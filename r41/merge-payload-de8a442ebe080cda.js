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
})({"index.wasm":{"bytes":39514754,"type":"application/wasm","sha256":"fc74679e3b97f76878947fcd4fbe1268cbfa6188182a2e33bbc3f5dc9bfa57d0","startup":true,"parts":[{"path":"payload/index.wasm-00-1ab08cebb48beff4.gz","rawBytes":39514754,"compressedBytes":10170592,"sha256":"1ab08cebb48beff4254d14fe2f03c6ee8aa17aba46240e92cce2e326f57fc1d5"}]},"index.pck":{"bytes":55618848,"type":"application/octet-stream","sha256":"87dfe8900871dfdcbe6e0bc3b3c9a646c896e814d243c302df77e21ba7f1e9d3","startup":true,"parts":[{"path":"payload/index.pck-00-ce49249782cf6b30.gz","rawBytes":16777216,"compressedBytes":16292951,"sha256":"ce49249782cf6b3079ac51f68e12eeed474b66518168ed959d9c25cce4f1a18f"},{"path":"payload/index.pck-01-9497bc06f5efabea.gz","rawBytes":16777216,"compressedBytes":16245587,"sha256":"9497bc06f5efabeaafb35a11b8282e292d079e3fd3786de7cf0d987749555c55"},{"path":"payload/index.pck-02-b243104d140275e1.gz","rawBytes":16777216,"compressedBytes":14282910,"sha256":"b243104d140275e1989b20627483dc99d1a70b8e4376ba34b982cd451d5a469e"},{"path":"payload/index.pck-03-0d552b1c58af34ab.gz","rawBytes":5287200,"compressedBytes":1255759,"sha256":"0d552b1c58af34abfab257861e8300e4d4f1b8b9067f95ee9f66801e544ad6f0"}]},"voices-fr.pck":{"bytes":48641700,"type":"application/octet-stream","sha256":"dfa51744ce87cb23a5dd08b1ebcb44afddefa525a8bfb7ffdb07763a401ffa6b","startup":false,"parts":[{"path":"payload/voices-fr.pck-00-8e0d177226f4756b.gz","rawBytes":16777216,"compressedBytes":14477947,"sha256":"8e0d177226f4756bbe13a89931dc99ebd3339a90c8f2da891c6a65c0000cefbc"},{"path":"payload/voices-fr.pck-01-0ae494fc86c17b93.gz","rawBytes":16777216,"compressedBytes":14584947,"sha256":"0ae494fc86c17b9349badd28cd7d397d9a77113c3604c9f47617bd4c171e6694"},{"path":"payload/voices-fr.pck-02-95b3ba6ee1475c77.gz","rawBytes":15087268,"compressedBytes":12982081,"sha256":"95b3ba6ee1475c7722e30920ef3ec9928d8c09ac5a2958dae25493ec186f0b8e"}],"voice":{"language":"fr","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/fr_ch01_alley_alley_gum_look.ogg","fallback_language":""}},"voices-en.pck":{"bytes":59957120,"type":"application/octet-stream","sha256":"0c5f75af8f6907ddeb3cd87223fd89aa37cbb4749bb26dca55d8ee861b8da838","startup":false,"parts":[{"path":"payload/voices-en.pck-00-5aac0b2011727a7d.gz","rawBytes":16777216,"compressedBytes":15218582,"sha256":"5aac0b2011727a7de5d90c306b6f178cd198baf322f5d43bc6630871c061516d"},{"path":"payload/voices-en.pck-01-ffd9472043abe0f1.gz","rawBytes":16777216,"compressedBytes":15352052,"sha256":"ffd9472043abe0f1fa6477629f474c75604ff05d5588ee46d9bb7fe05d6027b5"},{"path":"payload/voices-en.pck-02-07621075bcdd6770.gz","rawBytes":16777216,"compressedBytes":15154982,"sha256":"07621075bcdd6770262a7a82a6f24d5bd3062be665b765b503a1ab5c5d5e4e79"},{"path":"payload/voices-en.pck-03-9e0b7322be9de723.gz","rawBytes":9625472,"compressedBytes":8342259,"sha256":"9e0b7322be9de72308a947390d26409f14e3eaedbc8f65c6a1a1e1be9a78f9da"}],"voice":{"language":"en","sample_resource":"res://game/media/audio/voice/mature_dialogue/en/en_ch01_alley_alley_gum_look.ogg","fallback_language":""}},"video-fallback-logo_intro.pck":{"bytes":1157676,"type":"application/octet-stream","sha256":"1612e55496f6cd1ffea4fc0353b0f26acb4cb414d33e1c91ad9c9632265746cc","startup":false,"parts":[{"path":"payload/video-fallback-logo_intro.pck-00-3d5fa81c0de7cb77.gz","rawBytes":1157676,"compressedBytes":1115229,"sha256":"3d5fa81c0de7cb77aa1a1a8188d7e5e1f92b6f46dc8de63ac0533a4468bb5422"}],"videoFallback":{"id":"logo_intro","sample_resource":"res://game/media/video/logo_intro.ogv"}},"video-fallback-intro_new_game.pck":{"bytes":13060304,"type":"application/octet-stream","sha256":"0ab7894d8e714df828ef7f864f6c793ed051737594fe3f11fb6f668172418407","startup":false,"parts":[{"path":"payload/video-fallback-intro_new_game.pck-00-82bd3c494618d879.gz","rawBytes":13060304,"compressedBytes":12973065,"sha256":"82bd3c494618d87958adb7901dc2364644ca79e3bb549a36bafb5e6da37e8972"}],"videoFallback":{"id":"intro_new_game","sample_resource":"res://game/media/video/intro_new_game.ogv"}},"video-fallback-premium_main_background_loop.pck":{"bytes":446272,"type":"application/octet-stream","sha256":"0f841592c3fddc8b64a93aed7d6ddfa322c27503b09bc5a4dd96f469cf957130","startup":false,"parts":[{"path":"payload/video-fallback-premium_main_background_loop.pck-00-3e621faafb2b2450.gz","rawBytes":446272,"compressedBytes":443902,"sha256":"3e621faafb2b2450929286f623d2206a2b8805b24a3845dd840356d8535deeff"}],"videoFallback":{"id":"premium_main_background_loop","sample_resource":"res://game/media/video/premium_main_background_loop.ogv"}},"chapter-content.pck":{"bytes":118003192,"type":"application/octet-stream","sha256":"30d0fb06b51f05911c99b81db7ffdcc60a501edae06784b2035158203815bc38","startup":false,"parts":[{"path":"payload/chapter-content.pck-00-0b073425676ae8ea.gz","rawBytes":16777216,"compressedBytes":16710494,"sha256":"0b073425676ae8ea63c0d69c3f06e99cb3fa7f55b013877052686ef81de09638"},{"path":"payload/chapter-content.pck-01-8885a5878b41b9b9.gz","rawBytes":16777216,"compressedBytes":16757129,"sha256":"8885a5878b41b9b969015beb52a8363c7ae451b74c1024e42547fa6e0c317d4c"},{"path":"payload/chapter-content.pck-02-1d583d9c57a17017.gz","rawBytes":16777216,"compressedBytes":16670813,"sha256":"1d583d9c57a17017a8b2a5d357403a47408083d3d3a231007f9e4063a847f691"},{"path":"payload/chapter-content.pck-03-a884355e549ff9a3.gz","rawBytes":16777216,"compressedBytes":16642947,"sha256":"a884355e549ff9a388ec2b0b0f758c5946b96902378804561044e6b72430e890"},{"path":"payload/chapter-content.pck-04-09eb97bfa45162ac.gz","rawBytes":16777216,"compressedBytes":16402623,"sha256":"09eb97bfa45162acee6366f355a29597ac115ca70f5afa02be8ed9913b3169f4"},{"path":"payload/chapter-content.pck-05-4ec88fa3f7a9fd01.gz","rawBytes":16777216,"compressedBytes":16453404,"sha256":"4ec88fa3f7a9fd01bb07d55d1f4d9cb816845eb13e5f8bdadfabed3fcf44ee98"},{"path":"payload/chapter-content.pck-06-15c6d9a9e550a07e.gz","rawBytes":16777216,"compressedBytes":16568541,"sha256":"15c6d9a9e550a07e6eb80df88c63533e7cfbfd75fc6e55a19228d4f88af8e329"},{"path":"payload/chapter-content.pck-07-b2de95ea9dc8d75a.gz","rawBytes":562680,"compressedBytes":499039,"sha256":"b2de95ea9dc8d75a348d440d9fed116984b20c15cdd21c8ffa5a45992197abcc"}],"chapter":{"sample_resources":["res://game/art/variants/refonte/neon_dragon/neon-dragon.png","res://game/art/variants/scenes/main_street/main_street_main_1_hd.webp","res://game/art/variants/scenes/main_alley/alley.main_hd.webp","res://game/art/variants/scenes/main_roboshack/roboshack_main_hd.webp","res://game/art/variants/scenes/main_sperm_bank/sperm_bank_main_hd.webp","res://game/art/sprites/props/ch01/staff_room/conveyor.png"]}}});
