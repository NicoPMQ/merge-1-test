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
    const allowedVideoIds = new Set(["logo_intro", "intro_new_game", "premium_main_background_loop", "intro_new_game_en"]);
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
    const chapterFilename = "chapter-content.pck";
    const remainderFilename = "chapter-remainder.pck";

    function chapterBridge(filename) {
        const spec = payloads[filename];
        const manifest = JSON.stringify(spec ? {
            url: new URL(filename, base).href,
            bytes: spec.bytes,
            sha256: spec.sha256,
            sample_resources: spec.chapter.sample_resources,
            ...(spec.chapter.stage ? { stage: spec.chapter.stage } : {}),
        } : {});
        let transfer = null;
        let reload = false;
        function download(progressCallback) {
            if (!spec) return Promise.reject(new Error("Le contenu du chapitre est déjà compris dans le jeu."));
            if (!transfer) {
                transfer = { callbacks: new Set(), decoded: 0, promise: null };
                const current = transfer;
                current.promise = Promise.resolve().then(() => receiveChapter(spec, current, reload)).then(bytes => {
                    reload = false;
                    return bytes;
                }, error => {
                    reload = true;
                    throw error;
                }).finally(() => {
                    transfer = null;
                });
            }
            if (typeof progressCallback === "function" && !transfer.callbacks.has(progressCallback)) {
                transfer.callbacks.add(progressCallback);
                publishChapterProgress(progressCallback, transfer.decoded);
            }
            return transfer.promise;
        }
        const blockSize = spec?.chapter.stage ? 256 * 1024 : 0;
        return Object.freeze({ manifest_json: () => manifest, download,
            stream: (refresh, writeChunk, complete) => streamPayload(spec, refresh, writeChunk, complete, 180000, blockSize) });
    }

    function publishChapterProgress(callback, bytes) {
        try {
            callback(bytes);
        } catch {
            // Playback UI has no ownership of the content transfer.
        }
    }

    async function receiveChapter(spec, transfer, reload) {
        const subtle = window.crypto?.subtle;
        if (!subtle) throw new Error("La vérification du chapitre nécessite un contexte HTTPS sécurisé.");
        const output = new Uint8Array(spec.bytes);
        const reader = reconstruct(spec, undefined, reload).getReader();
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

    function streamVoice(language, reload, writeChunk, complete) {
        const descriptor = Object.hasOwn(voices, language) ? voices[language] : null;
        const spec = descriptor && byPath.get(new URL(descriptor.url).pathname);
        return streamPayload(spec, reload, writeChunk, complete, 180000, 256 * 1024);
    }

    Object.defineProperty(window, "MergeChapterContent", {
        value: chapterBridge(chapterFilename),
    });
    if (Object.hasOwn(payloads, remainderFilename)) {
        Object.defineProperty(window, "MergeChapterRemainder", { value: chapterBridge(remainderFilename) });
    }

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
})({"index.wasm":{"bytes":39514754,"type":"application/wasm","sha256":"fc74679e3b97f76878947fcd4fbe1268cbfa6188182a2e33bbc3f5dc9bfa57d0","startup":true,"parts":[{"path":"payload/index.wasm-00-1ab08cebb48beff4.gz","rawBytes":39514754,"compressedBytes":10170592,"sha256":"1ab08cebb48beff4254d14fe2f03c6ee8aa17aba46240e92cce2e326f57fc1d5"}]},"index.pck":{"bytes":27121424,"type":"application/octet-stream","sha256":"9d969547e325037ae67bab4546c91fadb95bc2a0a3e70d43d801ec2f3257f5af","startup":true,"parts":[{"path":"payload/index.pck-00-93358312f0810f9c.gz","rawBytes":16777216,"compressedBytes":16159153,"sha256":"93358312f0810f9ccd54d49955b81f0574247ac630d63ac8204100d714e23ec7"},{"path":"payload/index.pck-01-2629e7bb158de7a6.gz","rawBytes":10344208,"compressedBytes":4333776,"sha256":"2629e7bb158de7a6fc1796870b35453a5682c4b0545ca064bba2d831a8e6373e"}]},"voices-fr.pck":{"bytes":72835620,"type":"application/octet-stream","sha256":"85f6683c6561415818230a7f824b528da88beb5582b9209604c9fdcd3712c885","startup":false,"parts":[{"path":"payload/voices-fr.pck-00-1c9c8f8d34cc83c3.gz","rawBytes":16777216,"compressedBytes":14527541,"sha256":"1c9c8f8d34cc83c3034b272116ec57b9341ff9669a803b96ec1b181176a51c2c"},{"path":"payload/voices-fr.pck-01-260341453dc5fcd3.gz","rawBytes":16777216,"compressedBytes":14696848,"sha256":"260341453dc5fcd39eab98b369636b248fc4a56263faef36c3c891b148d05430"},{"path":"payload/voices-fr.pck-02-fba93c0409da6121.gz","rawBytes":16777216,"compressedBytes":15332598,"sha256":"fba93c0409da61216831653cc05d96ffa4d503d7ed7a4af06c1523d4ffba6a31"},{"path":"payload/voices-fr.pck-03-bb492934a7b3fce4.gz","rawBytes":16777216,"compressedBytes":15539822,"sha256":"bb492934a7b3fce4716d331c388cb2390ba5ec50d0bc432729eef16b89cd7be7"},{"path":"payload/voices-fr.pck-04-ae871fe08168386f.gz","rawBytes":5726756,"compressedBytes":4974886,"sha256":"ae871fe08168386fd52611752eae2792b01bf1b2635d232dffaa10c884e824d2"}],"voice":{"language":"fr","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/fr_ch01_alley_alley_gum_look.ogg","fallback_language":""}},"voices-en.pck":{"bytes":61564652,"type":"application/octet-stream","sha256":"cc1fd79263874f0fd6d298072eb49ceee6a25e1838de332de4b4bb04e5b8ace9","startup":false,"parts":[{"path":"payload/voices-en.pck-00-d3898a00c1675987.gz","rawBytes":16777216,"compressedBytes":15222818,"sha256":"d3898a00c167598767fdfa8f9d82a5e9911e710f87faa1c0b6375f1505b5de32"},{"path":"payload/voices-en.pck-01-e35c2071c6ae483e.gz","rawBytes":16777216,"compressedBytes":15369331,"sha256":"e35c2071c6ae483ed0118f5813da3da8b2821dd43f14bcddd087c59952e916fb"},{"path":"payload/voices-en.pck-02-0f88562b88d2cbb8.gz","rawBytes":16777216,"compressedBytes":15182513,"sha256":"0f88562b88d2cbb87354755c537882f8a9a78a7454c7d37c97b69acc3449bae6"},{"path":"payload/voices-en.pck-03-5d89eba43f57e825.gz","rawBytes":11233004,"compressedBytes":9796522,"sha256":"5d89eba43f57e825388242ad1e2a0bef84889aee7dc1c56a8d62b7fe648b6be9"}],"voice":{"language":"en","sample_resource":"res://game/media/audio/voice/mature_dialogue/en/en_ch01_alley_alley_gum_look.ogg","fallback_language":""}},"video-fallback-logo_intro.pck":{"bytes":1239500,"type":"application/octet-stream","sha256":"476ad2b03c95180089c34290e74cc6fb7b9c846e39dee6b49366f1a3ab5e1662","startup":false,"parts":[{"path":"payload/video-fallback-logo_intro.pck-00-adf157105779db77.gz","rawBytes":1239500,"compressedBytes":1228294,"sha256":"adf157105779db773921eccfcb6fc47355e5d05bc2e59e1a03b8d5ab6bb71b16"}],"videoFallback":{"id":"logo_intro","sample_resource":"res://game/media/video/logo_intro.ogv"}},"video-fallback-intro_new_game.pck":{"bytes":5236816,"type":"application/octet-stream","sha256":"10937eb9621d191e6311bb76940b0dea4375b62cdf10841cae1af1e551cae838","startup":false,"parts":[{"path":"payload/video-fallback-intro_new_game.pck-00-9dd493e42bd6df1c.gz","rawBytes":5236816,"compressedBytes":5204579,"sha256":"9dd493e42bd6df1c034619befdda8a7d3c2c5677c98e8bd29f555335af1e189c"}],"videoFallback":{"id":"intro_new_game","sample_resource":"res://game/media/video/intro_new_game.ogv"}},"video-fallback-premium_main_background_loop.pck":{"bytes":474144,"type":"application/octet-stream","sha256":"d8140e8aafbe8c7e9d1ba6898193a3416a7ae65ed7d75c52c0de145e21b8da58","startup":false,"parts":[{"path":"payload/video-fallback-premium_main_background_loop.pck-00-d3cd241df8cdd6ca.gz","rawBytes":474144,"compressedBytes":470902,"sha256":"d3cd241df8cdd6ca7d7e559116c68e069fa6b6b2b49569acee2249bcd8e2596d"}],"videoFallback":{"id":"premium_main_background_loop","sample_resource":"res://game/media/video/premium_main_background_loop.ogv"}},"video-fallback-intro_new_game_en.pck":{"bytes":5174900,"type":"application/octet-stream","sha256":"de696a7d2a11929e2b9e20fa6a756e02156caaca6512bf635612ef1680b0a449","startup":false,"parts":[{"path":"payload/video-fallback-intro_new_game_en.pck-00-1b134cf11bed71a4.gz","rawBytes":5174900,"compressedBytes":5143271,"sha256":"1b134cf11bed71a4b9049ac5842db5f45b882abc70184b0409bfe8d7704885bc"}],"videoFallback":{"id":"intro_new_game_en","sample_resource":"res://game/media/video/intro_new_game_en.ogv"}},"chapter-content.pck":{"bytes":203787736,"type":"application/octet-stream","sha256":"a4317f051a6d32c9d2567376f2b2dce8b9a80da2bc630cb34ad0b90a3b108303","startup":false,"parts":[{"path":"payload/chapter-content.pck-00-d7668674f0385c4c.gz","rawBytes":16777216,"compressedBytes":16578498,"sha256":"d7668674f0385c4c22b1a145c231cd9b1f3a36cd9853de726544c734635e4566"},{"path":"payload/chapter-content.pck-01-508043441d39da43.gz","rawBytes":16777216,"compressedBytes":16716253,"sha256":"508043441d39da433fa33231232584e8d792458c8367506162006e79c7684df1"},{"path":"payload/chapter-content.pck-02-74b42bd359e81009.gz","rawBytes":16777216,"compressedBytes":16714487,"sha256":"74b42bd359e81009e4049ba8860baadd185995cdef8b640965938c99f472c86d"},{"path":"payload/chapter-content.pck-03-f46c7a2c3daeb236.gz","rawBytes":16777216,"compressedBytes":16755570,"sha256":"f46c7a2c3daeb236db58119fcb4847d8f08362797105adeafd7ba7a65fe77998"},{"path":"payload/chapter-content.pck-04-66c72d96ae4eccac.gz","rawBytes":16777216,"compressedBytes":16747880,"sha256":"66c72d96ae4eccacc2c9d060c35fa501404d37782c495defaae0f8942cd02bd5"},{"path":"payload/chapter-content.pck-05-5bcc4be5611021c3.gz","rawBytes":16777216,"compressedBytes":16720189,"sha256":"5bcc4be5611021c32fc5ff1ab404b7730beef621f3e4140b8982e243dca7b6fb"},{"path":"payload/chapter-content.pck-06-0554309659532b2c.gz","rawBytes":16777216,"compressedBytes":16425593,"sha256":"0554309659532b2cf3569b02814a3da5f09af240763c037adc45eb055b85b1ac"},{"path":"payload/chapter-content.pck-07-8213910a2c770eaf.gz","rawBytes":16777216,"compressedBytes":16675647,"sha256":"8213910a2c770eaf93142b3eb37631fdb1bff5f1c880a5ac1d086edde1028c34"},{"path":"payload/chapter-content.pck-08-984e9c62e18bf429.gz","rawBytes":16777216,"compressedBytes":16622450,"sha256":"984e9c62e18bf42987b42e29348be0db90dd309da6bdfad30ef1074bffdd09e7"},{"path":"payload/chapter-content.pck-09-e5e0e6327d8acc7c.gz","rawBytes":16777216,"compressedBytes":16706901,"sha256":"e5e0e6327d8acc7cba99b8bbec26aeb91a3d9eab8eced91972a593b42fbdeff5"},{"path":"payload/chapter-content.pck-10-5ebd40524edf6888.gz","rawBytes":16777216,"compressedBytes":16548768,"sha256":"5ebd40524edf688832d5641a7c0fe068f27fa09b6f91ab3b909e6c83d17a8520"},{"path":"payload/chapter-content.pck-11-4f7bbbb069cffa2e.gz","rawBytes":16777216,"compressedBytes":16270140,"sha256":"4f7bbbb069cffa2e84c99de8703a78ef6aecbc51e8443eb935ecdd1b27553cd3"},{"path":"payload/chapter-content.pck-12-1bfa00f5a7abcd83.gz","rawBytes":2461144,"compressedBytes":2220899,"sha256":"1bfa00f5a7abcd836780122906fd31db569e963089311f595d11ca6c4bf08f74"}],"chapter":{"sample_resources":["res://game/art/variants/refonte/neon_dragon/neon-dragon.png","res://game/art/variants/scenes/main_street/main_street_main_1_hd.webp","res://game/art/variants/scenes/main_alley/alley.main_hd.webp","res://game/art/variants/scenes/main_roboshack/roboshack_main_hd.webp","res://game/art/variants/scenes/main_sperm_bank/sperm_bank_main_hd.webp","res://game/art/sprites/props/ch01/staff_room/conveyor.png"]}}});
