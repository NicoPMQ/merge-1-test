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
})({"index.wasm":{"bytes":39514754,"type":"application/wasm","sha256":"fc74679e3b97f76878947fcd4fbe1268cbfa6188182a2e33bbc3f5dc9bfa57d0","startup":true,"parts":[{"path":"payload/index.wasm-00-1ab08cebb48beff4.gz","rawBytes":39514754,"compressedBytes":10170592,"sha256":"1ab08cebb48beff4254d14fe2f03c6ee8aa17aba46240e92cce2e326f57fc1d5"}]},"index.pck":{"bytes":72051488,"type":"application/octet-stream","sha256":"8d60b25b3906d04082c5517d4e3cdd22ab095a18972248e96150220002560540","startup":true,"parts":[{"path":"payload/index.pck-00-470a3fafc7df3806.gz","rawBytes":16777216,"compressedBytes":15363408,"sha256":"470a3fafc7df3806b847c39f271323eb05aa368a09dce71e41ef847cb066df05"},{"path":"payload/index.pck-01-c7ffccc1117b76d4.gz","rawBytes":16777216,"compressedBytes":16090122,"sha256":"c7ffccc1117b76d4b2f18db7bc64e9618da8f08e652c8a028900bcef61007cca"},{"path":"payload/index.pck-02-a0f62216cecd186c.gz","rawBytes":16777216,"compressedBytes":15786546,"sha256":"a0f62216cecd186cdeea717c7b9eb3fd413ae96fc3d5a4c38f7ea109959d13d6"},{"path":"payload/index.pck-03-9de54b1c393d9518.gz","rawBytes":16777216,"compressedBytes":13060322,"sha256":"9de54b1c393d9518d0be23d3299871624bb6859033c0aedd347bba1c65374ec9"},{"path":"payload/index.pck-04-3e861578bfd1ac81.gz","rawBytes":4942624,"compressedBytes":1783513,"sha256":"3e861578bfd1ac818362e0def3015df6653731af0c4028e3bf14d9ff9be8b036"}]},"voices-fr.pck":{"bytes":71339560,"type":"application/octet-stream","sha256":"56b6661558658a3ba07e33b715a6b7ce04460729bd044ca17981614aa61575d1","startup":false,"parts":[{"path":"payload/voices-fr.pck-00-1106b35f9aabc761.gz","rawBytes":16777216,"compressedBytes":14527545,"sha256":"1106b35f9aabc76162899f39a0ce568bf4004a68aaf01627a6d039268549291f"},{"path":"payload/voices-fr.pck-01-abe45a05d80b9432.gz","rawBytes":16777216,"compressedBytes":14633550,"sha256":"abe45a05d80b9432da47520cc474c70c2f73b3e5fd9d188debb80c2f520135bb"},{"path":"payload/voices-fr.pck-02-77deca47e87a7064.gz","rawBytes":16777216,"compressedBytes":15368845,"sha256":"77deca47e87a7064673cac4509a0f45a777dfc937364ca593728b44c34da2398"},{"path":"payload/voices-fr.pck-03-805d7c57c21bd0bc.gz","rawBytes":16777216,"compressedBytes":15570655,"sha256":"805d7c57c21bd0bcbb9a8d8299d43eacbeb861db0e0593a55e5ed6fb94d54508"},{"path":"payload/voices-fr.pck-04-dfffd03048bab4d2.gz","rawBytes":4230696,"compressedBytes":3581487,"sha256":"dfffd03048bab4d231f8547277c50d1a1638da1b38826023d7cc67b5b8ce60e4"}],"voice":{"language":"fr","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/fr_ch01_alley_alley_gum_look.ogg","fallback_language":""}},"voices-en.pck":{"bytes":59957120,"type":"application/octet-stream","sha256":"0c5f75af8f6907ddeb3cd87223fd89aa37cbb4749bb26dca55d8ee861b8da838","startup":false,"parts":[{"path":"payload/voices-en.pck-00-5aac0b2011727a7d.gz","rawBytes":16777216,"compressedBytes":15218582,"sha256":"5aac0b2011727a7de5d90c306b6f178cd198baf322f5d43bc6630871c061516d"},{"path":"payload/voices-en.pck-01-ffd9472043abe0f1.gz","rawBytes":16777216,"compressedBytes":15352052,"sha256":"ffd9472043abe0f1fa6477629f474c75604ff05d5588ee46d9bb7fe05d6027b5"},{"path":"payload/voices-en.pck-02-07621075bcdd6770.gz","rawBytes":16777216,"compressedBytes":15154982,"sha256":"07621075bcdd6770262a7a82a6f24d5bd3062be665b765b503a1ab5c5d5e4e79"},{"path":"payload/voices-en.pck-03-9e0b7322be9de723.gz","rawBytes":9625472,"compressedBytes":8342259,"sha256":"9e0b7322be9de72308a947390d26409f14e3eaedbc8f65c6a1a1e1be9a78f9da"}],"voice":{"language":"en","sample_resource":"res://game/media/audio/voice/mature_dialogue/en/en_ch01_alley_alley_gum_look.ogg","fallback_language":""}},"video-fallback-logo_intro.pck":{"bytes":1239500,"type":"application/octet-stream","sha256":"476ad2b03c95180089c34290e74cc6fb7b9c846e39dee6b49366f1a3ab5e1662","startup":false,"parts":[{"path":"payload/video-fallback-logo_intro.pck-00-adf157105779db77.gz","rawBytes":1239500,"compressedBytes":1228294,"sha256":"adf157105779db773921eccfcb6fc47355e5d05bc2e59e1a03b8d5ab6bb71b16"}],"videoFallback":{"id":"logo_intro","sample_resource":"res://game/media/video/logo_intro.ogv"}},"video-fallback-intro_new_game.pck":{"bytes":7126032,"type":"application/octet-stream","sha256":"b35c34848b4c2aa4d60bc2af3b29d49bf32af19ad150bffc4a6d172594499120","startup":false,"parts":[{"path":"payload/video-fallback-intro_new_game.pck-00-6749036ad7a74938.gz","rawBytes":7126032,"compressedBytes":7096053,"sha256":"6749036ad7a74938c8aa836cbd15481dabdfaf33de73c2913f7123c4f39e8fac"}],"videoFallback":{"id":"intro_new_game","sample_resource":"res://game/media/video/intro_new_game.ogv"}},"video-fallback-premium_main_background_loop.pck":{"bytes":446272,"type":"application/octet-stream","sha256":"0f841592c3fddc8b64a93aed7d6ddfa322c27503b09bc5a4dd96f469cf957130","startup":false,"parts":[{"path":"payload/video-fallback-premium_main_background_loop.pck-00-3e621faafb2b2450.gz","rawBytes":446272,"compressedBytes":443902,"sha256":"3e621faafb2b2450929286f623d2206a2b8805b24a3845dd840356d8535deeff"}],"videoFallback":{"id":"premium_main_background_loop","sample_resource":"res://game/media/video/premium_main_background_loop.ogv"}},"chapter-content.pck":{"bytes":171481808,"type":"application/octet-stream","sha256":"cdab7166cd1eba0a49acdb7f453a5fb5f5413a573738f82dadbc46fe95da00b6","startup":false,"parts":[{"path":"payload/chapter-content.pck-00-f89f9107e49e8c01.gz","rawBytes":16777216,"compressedBytes":16623359,"sha256":"f89f9107e49e8c011aa92a6da914a05e6031418c129a323b4013ee842c46561b"},{"path":"payload/chapter-content.pck-01-abf2f7f9276bcb49.gz","rawBytes":16777216,"compressedBytes":16651431,"sha256":"abf2f7f9276bcb49008270b44c885cba8f27cdf392c5bd970d66244e16137f7f"},{"path":"payload/chapter-content.pck-02-7aee200247b0da77.gz","rawBytes":16777216,"compressedBytes":16656288,"sha256":"7aee200247b0da77f85a2b30ecd28b28243b3067a40b2807668ebefec03570f5"},{"path":"payload/chapter-content.pck-03-c5cd7d5f10262fa9.gz","rawBytes":16777216,"compressedBytes":16662647,"sha256":"c5cd7d5f10262fa99ae5d54ce546e01f36bd9e30b3e767c0960546e777ef4716"},{"path":"payload/chapter-content.pck-04-b45ec0bfa9896425.gz","rawBytes":16777216,"compressedBytes":16641475,"sha256":"b45ec0bfa989642556033bce3a90c43365d0e9fd3b1ea9dec2b24f722f87ae29"},{"path":"payload/chapter-content.pck-05-a8ab273154582e2f.gz","rawBytes":16777216,"compressedBytes":16442737,"sha256":"a8ab273154582e2f44d9850b3d92050737805e3ea2c34dc71b022fa2ea8f6ff3"},{"path":"payload/chapter-content.pck-06-4d25ceb89f39d391.gz","rawBytes":16777216,"compressedBytes":16535855,"sha256":"4d25ceb89f39d39170eaff01ac804d9a0a0c02743e79db3a096d110018bf8801"},{"path":"payload/chapter-content.pck-07-1de444aaaaed6c88.gz","rawBytes":16777216,"compressedBytes":16664533,"sha256":"1de444aaaaed6c886fa04211513de43604f42e73dd0b9cd84723615498f4aa28"},{"path":"payload/chapter-content.pck-08-78a036cc94f86161.gz","rawBytes":16777216,"compressedBytes":16571488,"sha256":"78a036cc94f86161a36ac65046171f0079464314a8a2cce969120de97e275400"},{"path":"payload/chapter-content.pck-09-722d8218b0e2eadb.gz","rawBytes":16777216,"compressedBytes":16599896,"sha256":"722d8218b0e2eadbd63bba614c1094923e3896fd09dcc59457672fae04fc21f1"},{"path":"payload/chapter-content.pck-10-bde7d132d49bf251.gz","rawBytes":3709648,"compressedBytes":3561457,"sha256":"bde7d132d49bf251dc2add9e6b20bae0880bc7c4e2ab272fda662f4d21397c48"}],"chapter":{"sample_resources":["res://game/art/variants/refonte/neon_dragon/neon-dragon.png","res://game/art/variants/scenes/main_street/main_street_main_1_hd.webp","res://game/art/variants/scenes/main_alley/alley.main_hd.webp","res://game/art/variants/scenes/main_roboshack/roboshack_main_hd.webp","res://game/art/variants/scenes/main_sperm_bank/sperm_bank_main_hd.webp","res://game/art/sprites/props/ch01/staff_room/conveyor.png"]}}});
