(function installMergePayloadFetch(payloads) {
    "use strict";

    const nativeFetch = window.fetch.bind(window);
    const base = new URL("./", document.baseURI);
    const byPath = new Map(
        Object.entries(payloads).map(([path, spec]) => [new URL(path, base).pathname, spec]),
    );
    const voices = Object.fromEntries(Object.entries(payloads).filter(([, spec]) => spec.voice).map(([path, spec]) => [
        spec.voice.language,
        {
            url: new URL(path, base).href,
            bytes: spec.bytes,
            sha256: spec.sha256,
            sample_resource: spec.voice.sample_resource,
            fallback_language: spec.voice.fallback_language,
        },
    ]));
    const voiceManifest = JSON.stringify({
        version: 1,
        mode: Object.keys(voices).length > 0 ? "split" : "bundled",
        packs: voices,
    });
    Object.defineProperty(window, "MergeVoicePacks", {
        value: Object.freeze({ manifest_json: () => voiceManifest, stream: streamVoice }),
    });
    const allowedVideoIds = new Set(["logo_intro", "intro_new_game", "premium_main_background_loop"]);
    const videos = Object.entries(payloads).filter(([, spec]) => spec.videoFallback);
    const videoWitness = id => `res://game/media/video/${id}.ogv`;
    const legacyVideo = videos.find(([path, spec]) => path === "videos-fallback.pck" &&
        !Object.hasOwn(spec.videoFallback, "id") && spec.videoFallback.sample_resource === videoWitness("logo_intro"));
    const videosById = new Map(videos.filter(([path, spec]) => {
        const { id, sample_resource: witness } = spec.videoFallback;
        return allowedVideoIds.has(id) && path === `video-fallback-${id}.pck` && witness === videoWitness(id);
    }).map(entry => [entry[1].videoFallback.id, entry]));
    function selectVideo(id) {
        if (id === undefined || id === "") return legacyVideo;
        return allowedVideoIds.has(id) ? videosById.get(id) ?? legacyVideo : undefined;
    }
    function videoManifest(id) {
        const video = selectVideo(id);
        if (!video) return "{}";
        const [path, spec] = video;
        return JSON.stringify({ url: new URL(path, base).href, bytes: spec.bytes, sha256: spec.sha256,
            sample_resource: spec.videoFallback.sample_resource, ...(spec.videoFallback.id ? { id: spec.videoFallback.id } : {}) });
    }
    async function fetchVideoBytes(reload, callback, id) {
        const video = selectVideo(id);
        let bytes = null;
        if (video) {
            const controller = new AbortController();
            const timeout = setTimeout(() => controller.abort(), 45000);
            try {
                const url = new URL(video[0], base);
                if (reload) url.searchParams.set("merge-video-reload", "1");
                const incoming = await window.fetch(url, { signal: controller.signal });
                if (incoming.ok && Number(incoming.headers.get("Content-Length")) === video[1].bytes) {
                    const data = await incoming.arrayBuffer();
                    if (data.byteLength === video[1].bytes) bytes = new Uint8Array(data);
                }
            } catch {
                // The Godot caller performs one retry and may continue with the media skipped.
            } finally {
                clearTimeout(timeout);
            }
        }
        callback(bytes);
    }
    function streamVideo(reload, writeChunk, complete, id) {
        return streamPayload(selectVideo(id)?.[1], reload, writeChunk, complete, 45000, 256 * 1024);
    }
    function beginVideo(reload, writeChunk, complete, id) {
        const controller = new AbortController();
        void streamPayload(selectVideo(id)?.[1], reload, writeChunk, complete, 45000, 256 * 1024, controller);
        return Object.freeze({ cancel: () => controller.abort() });
    }
    Object.defineProperty(window, "MergeVideoFallback", {
        value: Object.freeze({ manifest_json: videoManifest, fetch_bytes: fetchVideoBytes, stream: streamVideo, begin: beginVideo }),
    });
    const chapter = Object.entries(payloads).find(([, spec]) => spec.chapter);
    const chapterManifest = JSON.stringify(chapter ? {
        url: new URL(chapter[0], base).href,
        bytes: chapter[1].bytes,
        sha256: chapter[1].sha256,
        sample_resources: chapter[1].chapter.sample_resources,
    } : {});
    let chapterTransfer = null;
    let reloadChapter = false;

    function publishChapterProgress(callback, bytes) {
        try {
            callback(bytes);
        } catch {
            // Playback UI has no ownership of the content transfer.
        }
    }

    async function receiveChapter(transfer) {
        const subtle = window.crypto?.subtle;
        if (!subtle) throw new Error("La vérification du chapitre nécessite un contexte HTTPS sécurisé.");
        const spec = chapter[1];
        const output = new Uint8Array(spec.bytes);
        const reader = reconstruct(spec, undefined, reloadChapter).getReader();
        try {
            while (true) {
                const { done, value } = await reader.read();
                if (done) break;
                if (transfer.decoded + value.byteLength > output.byteLength) {
                    throw new Error("La taille du chapitre est invalide.");
                }
                output.set(value, transfer.decoded);
                transfer.decoded += value.byteLength;
                for (const callback of transfer.callbacks) publishChapterProgress(callback, transfer.decoded);
            }
        } catch (error) {
            await reader.cancel(error).catch(() => {});
            throw error;
        } finally {
            reader.releaseLock();
        }
        if (transfer.decoded !== spec.bytes) throw new Error("Le chapitre téléchargé est incomplet.");
        const digest = new Uint8Array(await subtle.digest("SHA-256", output.buffer));
        const sha256 = Array.from(digest, byte => byte.toString(16).padStart(2, "0")).join("");
        if (sha256 !== spec.sha256) throw new Error("L’empreinte du chapitre téléchargé est invalide.");
        return output.buffer;
    }

    function downloadChapter(progressCallback) {
        if (!chapter) return Promise.reject(new Error("Le contenu du chapitre est déjà compris dans le jeu."));
        if (!chapterTransfer) {
            const transfer = { callbacks: new Set(), decoded: 0, promise: null };
            chapterTransfer = transfer;
            transfer.promise = Promise.resolve().then(() => receiveChapter(transfer)).then(bytes => {
                reloadChapter = false;
                return bytes;
            }, error => {
                reloadChapter = true;
                throw error;
            }).finally(() => {
                chapterTransfer = null;
            });
        }
        if (typeof progressCallback === "function" && !chapterTransfer.callbacks.has(progressCallback)) {
            chapterTransfer.callbacks.add(progressCallback);
            publishChapterProgress(progressCallback, chapterTransfer.decoded);
        }
        return chapterTransfer.promise;
    }

    async function streamPayload(spec, reload, writeChunk, complete, timeoutMs, blockSize = 0, controller = new AbortController()) {
        if (!spec) {
            complete(false);
            return;
        }
        const timeout = setTimeout(() => controller.abort(), timeoutMs);
        const reader = reconstruct(spec, controller.signal, reload).getReader();
        const cancelReader = () => { void reader.cancel(controller.signal.reason).catch(() => {}); };
        controller.signal.addEventListener("abort", cancelReader, { once: true });
        let block = blockSize ? new Uint8Array(blockSize) : null;
        let filled = 0;
        let transferred = 0;
        let valid = false;
        try {
            while (true) {
                const { done, value } = await reader.read();
                if (controller.signal.aborted) throw new Error("La lecture a expiré.");
                if (done) break;
                transferred += value.byteLength;
                if (transferred > spec.bytes) throw new Error("La taille du paquet est invalide.");
                if (!block) {
                    writeChunk(value);
                    continue;
                }
                // Small folded blocks avoid a Godot callback for every decompression fragment.
                for (let offset = 0; offset < value.byteLength;) {
                    if (controller.signal.aborted) throw controller.signal.reason;
                    const take = Math.min(blockSize - filled, value.byteLength - offset);
                    block.set(value.subarray(offset, offset + take), filled);
                    filled += take;
                    offset += take;
                    if (filled === blockSize) {
                        writeChunk(block);
                        block = new Uint8Array(blockSize);
                        filled = 0;
                    }
                }
            }
            valid = transferred === spec.bytes;
            if (valid && filled > 0) writeChunk(block.subarray(0, filled));
        } catch (error) {
            valid = false;
            if (!controller.signal.aborted) await reader.cancel(error).catch(() => {});
        } finally {
            controller.signal.removeEventListener("abort", cancelReader);
            reader.releaseLock();
            clearTimeout(timeout);
        }
        complete(valid && !controller.signal.aborted);
    }

    function streamChapter(reload, writeChunk, complete) {
        return streamPayload(chapter?.[1], reload, writeChunk, complete, 180000);
    }

    function streamVoice(language, reload, writeChunk, complete) {
        const descriptor = Object.hasOwn(voices, language) ? voices[language] : null;
        const spec = descriptor && byPath.get(new URL(descriptor.url).pathname);
        return streamPayload(spec, reload, writeChunk, complete, 180000, 256 * 1024);
    }

    Object.defineProperty(window, "MergeChapterContent", {
        value: Object.freeze({ manifest_json: () => chapterManifest, download: downloadChapter, stream: streamChapter }),
    });

    function segmentReader(response, part) {
        const encoding = response.headers.get("Content-Encoding")?.trim().toLowerCase();
        const length = response.headers.get("Content-Length");
        // Some CDNs serve the stored .gz as HTTP gzip, which Fetch already decodes.
        // A different advertised length can be an outer gzip wrapper around the stored file.
        if ((encoding === "gzip" || encoding === "x-gzip") &&
                (length === null || Number(length) === part.compressedBytes)) {
            return response.body.getReader();
        }
        if (!("DecompressionStream" in window)) {
            void response.body.cancel().catch(() => {});
            throw new Error("Ce navigateur ne sait pas décompresser les données du jeu.");
        }
        return response.body.pipeThrough(new DecompressionStream("gzip")).getReader();
    }

    function reconstruct(spec, signal, reload) {
        let index = 0;
        let reader = null;
        let decodedLength = 0;
        let activePart = "";

        return new ReadableStream({
            async pull(controller) {
                try {
                    while (index < spec.parts.length) {
                        if (signal?.aborted) throw signal.reason;
                        const part = spec.parts[index];
                        activePart = part.path;
                        if (!reader) {
                            const response = await nativeFetch(new URL(part.path, base), { signal, cache: reload ? "reload" : "default" });
                            if (signal?.aborted) {
                                void response.body?.cancel().catch(() => {});
                                throw signal.reason;
                            }
                            if (!response.ok || !response.body) {
                                throw new Error(`Le segment ${part.path} est indisponible (HTTP ${response.status}).`);
                            }
                            reader = segmentReader(response, part);
                            decodedLength = 0;
                        }

                        const chunk = await reader.read();
                        if (chunk.done) {
                            if (decodedLength !== part.rawBytes) {
                                throw new Error(`Le segment ${part.path} est incomplet.`);
                            }
                            reader.releaseLock();
                            reader = null;
                            index++;
                            continue;
                        }
                        decodedLength += chunk.value.byteLength;
                        if (decodedLength > part.rawBytes) {
                            throw new Error(`La taille du segment ${part.path} est invalide.`);
                        }
                        controller.enqueue(chunk.value);
                        return;
                    }
                    controller.close();
                } catch (error) {
                    const failure = error instanceof Error ? error : new Error(`Erreur de lecture du segment ${activePart}.`);
                    if (reader) {
                        void reader.cancel(failure).catch(() => {});
                        reader.releaseLock();
                        reader = null;
                    }
                    if (spec.startup !== false) window.dispatchEvent(new CustomEvent("merge-payload-error", { detail: failure }));
                    controller.error(failure);
                }
            },
            cancel(reason) {
                if (reader) return reader.cancel(reason);
                return undefined;
            },
        });
    }

    window.fetch = function fetchMergePayload(input, options) {
        const request = input instanceof Request ? input : null;
        const method = String(options?.method || request?.method || "GET").toUpperCase();
        let url;
        try {
            url = new URL(request?.url || input, base);
        } catch {
            return nativeFetch(input, options);
        }
        const spec = url.origin === base.origin && method === "GET" ? byPath.get(url.pathname) : undefined;
        if (!spec) return nativeFetch(input, options);
        let reload = url.searchParams.has("merge-voice-reload");
        if (spec.videoFallback) reload = url.searchParams.get("merge-video-reload") === "1";
        if (spec.chapter) reload = url.searchParams.get("merge-chapter-reload") === "1";
        const stream = reconstruct(spec, options?.signal || request?.signal, reload);
        return Promise.resolve(new Response(stream, {
            headers: { "Content-Type": spec.type, "Content-Length": String(spec.bytes) },
        }));
    };
})({"index.wasm":{"bytes":39514754,"type":"application/wasm","sha256":"fc74679e3b97f76878947fcd4fbe1268cbfa6188182a2e33bbc3f5dc9bfa57d0","startup":true,"parts":[{"path":"payload/index.wasm-00-1ab08cebb48beff4.gz","rawBytes":39514754,"compressedBytes":10170592,"sha256":"1ab08cebb48beff4254d14fe2f03c6ee8aa17aba46240e92cce2e326f57fc1d5"}]},"index.pck":{"bytes":68558900,"type":"application/octet-stream","sha256":"e8cc8bbcce375ca477f607c930117e05d2b561cc907e90422af701eabf25a8c6","startup":true,"parts":[{"path":"payload/index.pck-00-7da0f06e62f73cde.gz","rawBytes":16777216,"compressedBytes":15325586,"sha256":"7da0f06e62f73cde61360fa4d989bfa548402aa221aad38c42ec6641a0ae469b"},{"path":"payload/index.pck-01-fb510900e5fc546f.gz","rawBytes":16777216,"compressedBytes":16036711,"sha256":"fb510900e5fc546fa0c120f47bd6f790e0e811bee5172a89f01ccb29f281840b"},{"path":"payload/index.pck-02-95c1a26dbaf55bc1.gz","rawBytes":16777216,"compressedBytes":15597904,"sha256":"95c1a26dbaf55bc1bc958decbd87ec420e71684a23b3e33f71277cab600d69f5"},{"path":"payload/index.pck-03-22d5448b9d073556.gz","rawBytes":16777216,"compressedBytes":10432896,"sha256":"22d5448b9d073556791e8283b4039fcd1186f2f85fcb07bede5b2694668d6f34"},{"path":"payload/index.pck-04-9259bc13ee2f570d.gz","rawBytes":1450036,"compressedBytes":1159680,"sha256":"9259bc13ee2f570de8480bba863ef8132384e2dde8ca97dc9d2e80fa8a38141b"}]},"voices-fr.pck":{"bytes":71386692,"type":"application/octet-stream","sha256":"912540f1a2c6128ad63e734c8619e1aacb07061355f05ec3a3a3ae074b103ba2","startup":false,"parts":[{"path":"payload/voices-fr.pck-00-2cb8807003b14993.gz","rawBytes":16777216,"compressedBytes":14527545,"sha256":"2cb8807003b14993533ec0becccee0af3439d537ff01e3c65fac470be39c6f54"},{"path":"payload/voices-fr.pck-01-aeea8eaf2fc3a836.gz","rawBytes":16777216,"compressedBytes":14636753,"sha256":"aeea8eaf2fc3a8364a17bf821803e068701a5e67e015f18cc6779d890503b713"},{"path":"payload/voices-fr.pck-02-9b60cf2f8dddf8b1.gz","rawBytes":16777216,"compressedBytes":15367826,"sha256":"9b60cf2f8dddf8b138817a3530779e42d8ed1efb8d949b2a47dfdeae8d6a4e99"},{"path":"payload/voices-fr.pck-03-3b5e15a714a1be99.gz","rawBytes":16777216,"compressedBytes":15570567,"sha256":"3b5e15a714a1be9973e4f0a24a764ed5af02e4012e9314e61fb30b0b9fdebb69"},{"path":"payload/voices-fr.pck-04-fd6dbdcbdc59ead2.gz","rawBytes":4277828,"compressedBytes":3623729,"sha256":"fd6dbdcbdc59ead2fdc4cc2f9bd8fb029fd29cec7b91f787b3d19ad32f1bab96"}],"voice":{"language":"fr","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/fr_ch01_alley_alley_gum_look.ogg","fallback_language":""}},"voices-en.pck":{"bytes":59957120,"type":"application/octet-stream","sha256":"0c5f75af8f6907ddeb3cd87223fd89aa37cbb4749bb26dca55d8ee861b8da838","startup":false,"parts":[{"path":"payload/voices-en.pck-00-5aac0b2011727a7d.gz","rawBytes":16777216,"compressedBytes":15218582,"sha256":"5aac0b2011727a7de5d90c306b6f178cd198baf322f5d43bc6630871c061516d"},{"path":"payload/voices-en.pck-01-ffd9472043abe0f1.gz","rawBytes":16777216,"compressedBytes":15352052,"sha256":"ffd9472043abe0f1fa6477629f474c75604ff05d5588ee46d9bb7fe05d6027b5"},{"path":"payload/voices-en.pck-02-07621075bcdd6770.gz","rawBytes":16777216,"compressedBytes":15154982,"sha256":"07621075bcdd6770262a7a82a6f24d5bd3062be665b765b503a1ab5c5d5e4e79"},{"path":"payload/voices-en.pck-03-9e0b7322be9de723.gz","rawBytes":9625472,"compressedBytes":8342259,"sha256":"9e0b7322be9de72308a947390d26409f14e3eaedbc8f65c6a1a1e1be9a78f9da"}],"voice":{"language":"en","sample_resource":"res://game/media/audio/voice/mature_dialogue/en/en_ch01_alley_alley_gum_look.ogg","fallback_language":""}},"video-fallback-logo_intro.pck":{"bytes":1239500,"type":"application/octet-stream","sha256":"476ad2b03c95180089c34290e74cc6fb7b9c846e39dee6b49366f1a3ab5e1662","startup":false,"parts":[{"path":"payload/video-fallback-logo_intro.pck-00-adf157105779db77.gz","rawBytes":1239500,"compressedBytes":1228294,"sha256":"adf157105779db773921eccfcb6fc47355e5d05bc2e59e1a03b8d5ab6bb71b16"}],"videoFallback":{"id":"logo_intro","sample_resource":"res://game/media/video/logo_intro.ogv"}},"video-fallback-intro_new_game.pck":{"bytes":7126032,"type":"application/octet-stream","sha256":"b35c34848b4c2aa4d60bc2af3b29d49bf32af19ad150bffc4a6d172594499120","startup":false,"parts":[{"path":"payload/video-fallback-intro_new_game.pck-00-6749036ad7a74938.gz","rawBytes":7126032,"compressedBytes":7096053,"sha256":"6749036ad7a74938c8aa836cbd15481dabdfaf33de73c2913f7123c4f39e8fac"}],"videoFallback":{"id":"intro_new_game","sample_resource":"res://game/media/video/intro_new_game.ogv"}},"video-fallback-premium_main_background_loop.pck":{"bytes":446272,"type":"application/octet-stream","sha256":"0f841592c3fddc8b64a93aed7d6ddfa322c27503b09bc5a4dd96f469cf957130","startup":false,"parts":[{"path":"payload/video-fallback-premium_main_background_loop.pck-00-3e621faafb2b2450.gz","rawBytes":446272,"compressedBytes":443902,"sha256":"3e621faafb2b2450929286f623d2206a2b8805b24a3845dd840356d8535deeff"}],"videoFallback":{"id":"premium_main_background_loop","sample_resource":"res://game/media/video/premium_main_background_loop.ogv"}},"chapter-content.pck":{"bytes":175860256,"type":"application/octet-stream","sha256":"4e4e0044249f461e86a0b60963be234179dccac31a35be9a5a8ba7cc30604bb9","startup":false,"parts":[{"path":"payload/chapter-content.pck-00-ab7d7570b82955a3.gz","rawBytes":16777216,"compressedBytes":16623358,"sha256":"ab7d7570b82955a31c4a6c7ca9614297bcafd8d83a3c76a2a6596251d640e071"},{"path":"payload/chapter-content.pck-01-cb5ebcad40bafc14.gz","rawBytes":16777216,"compressedBytes":16650512,"sha256":"cb5ebcad40bafc14de34215604f0760ccd56fc9c545e3df5af5d341c88e40c98"},{"path":"payload/chapter-content.pck-02-54fd8d6327160707.gz","rawBytes":16777216,"compressedBytes":16656268,"sha256":"54fd8d63271607070aa1dcf9ced5ad18decab8323a882d065223229b2ac6354e"},{"path":"payload/chapter-content.pck-03-d1de674c86613558.gz","rawBytes":16777216,"compressedBytes":16685831,"sha256":"d1de674c86613558b8fe0f202fa326ba9339179a0112f9eb49f4c1eddb7c937e"},{"path":"payload/chapter-content.pck-04-2a9490e8d2bf564d.gz","rawBytes":16777216,"compressedBytes":16628380,"sha256":"2a9490e8d2bf564d20f8ed7d432835ce0c540176acda2126b91841ae3f05e072"},{"path":"payload/chapter-content.pck-05-dce71abffa9a758e.gz","rawBytes":16777216,"compressedBytes":16502350,"sha256":"dce71abffa9a758e00cda207e8720b77d2d1fc34614e0245c756d02f023577b5"},{"path":"payload/chapter-content.pck-06-44eeb7c76ce2f62a.gz","rawBytes":16777216,"compressedBytes":16447758,"sha256":"44eeb7c76ce2f62a59fcb60d2a662013f2492120d800d22db13b46a07f52a637"},{"path":"payload/chapter-content.pck-07-75dd8aca3892c46c.gz","rawBytes":16777216,"compressedBytes":16724757,"sha256":"75dd8aca3892c46ce512a2eb49a419ab5180b4bd6606606dc1b9022447d1d2a5"},{"path":"payload/chapter-content.pck-08-25b574ea44bc8ef7.gz","rawBytes":16777216,"compressedBytes":16551365,"sha256":"25b574ea44bc8ef7487718474dc7792a20856ff54a6eacf8d1f3636cc0b792d9"},{"path":"payload/chapter-content.pck-09-107e8f6be557b319.gz","rawBytes":16777216,"compressedBytes":16583979,"sha256":"107e8f6be557b319182fab696d502239aab8f4456db689ef5cd8ca1a5edbc547"},{"path":"payload/chapter-content.pck-10-5ae735c8160d9792.gz","rawBytes":8088096,"compressedBytes":7872453,"sha256":"5ae735c8160d97926a6051c30496dfce521789f865f620cd34d2f76ce2cb9d01"}],"chapter":{"sample_resources":["res://game/art/variants/refonte/neon_dragon/neon-dragon.png","res://game/art/variants/scenes/main_street/main_street_main_1_hd.webp","res://game/art/variants/scenes/main_alley/alley.main_hd.webp","res://game/art/variants/scenes/main_roboshack/roboshack_main_hd.webp","res://game/art/variants/scenes/main_sperm_bank/sperm_bank_main_hd.webp","res://game/art/sprites/props/ch01/staff_room/conveyor.png"]}}});
