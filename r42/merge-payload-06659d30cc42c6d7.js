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
})({"index.wasm":{"bytes":39514754,"type":"application/wasm","sha256":"fc74679e3b97f76878947fcd4fbe1268cbfa6188182a2e33bbc3f5dc9bfa57d0","startup":true,"parts":[{"path":"payload/index.wasm-00-1ab08cebb48beff4.gz","rawBytes":39514754,"compressedBytes":10170592,"sha256":"1ab08cebb48beff4254d14fe2f03c6ee8aa17aba46240e92cce2e326f57fc1d5"}]},"index.pck":{"bytes":27554304,"type":"application/octet-stream","sha256":"331be9ba8fab001ad61d2936356c3cf9b81b1b83b3ea3fc56b1ce3c9f5f04a34","startup":true,"parts":[{"path":"payload/index.pck-00-0e37e596ed2bfddd.gz","rawBytes":16777216,"compressedBytes":16159153,"sha256":"0e37e596ed2bfddd23f114715767ad833ab4cc17d5ad0178803ec9b7300ecea6"},{"path":"payload/index.pck-01-8e4528d9db996e72.gz","rawBytes":10777088,"compressedBytes":4452867,"sha256":"8e4528d9db996e7252ba3fd844e5fec0dbb58fdd8b2c9938e6239bfac6edf1b9"}]},"voices-fr.pck":{"bytes":72835620,"type":"application/octet-stream","sha256":"85f6683c6561415818230a7f824b528da88beb5582b9209604c9fdcd3712c885","startup":false,"parts":[{"path":"payload/voices-fr.pck-00-1c9c8f8d34cc83c3.gz","rawBytes":16777216,"compressedBytes":14527541,"sha256":"1c9c8f8d34cc83c3034b272116ec57b9341ff9669a803b96ec1b181176a51c2c"},{"path":"payload/voices-fr.pck-01-260341453dc5fcd3.gz","rawBytes":16777216,"compressedBytes":14696848,"sha256":"260341453dc5fcd39eab98b369636b248fc4a56263faef36c3c891b148d05430"},{"path":"payload/voices-fr.pck-02-fba93c0409da6121.gz","rawBytes":16777216,"compressedBytes":15332598,"sha256":"fba93c0409da61216831653cc05d96ffa4d503d7ed7a4af06c1523d4ffba6a31"},{"path":"payload/voices-fr.pck-03-bb492934a7b3fce4.gz","rawBytes":16777216,"compressedBytes":15539822,"sha256":"bb492934a7b3fce4716d331c388cb2390ba5ec50d0bc432729eef16b89cd7be7"},{"path":"payload/voices-fr.pck-04-ae871fe08168386f.gz","rawBytes":5726756,"compressedBytes":4974886,"sha256":"ae871fe08168386fd52611752eae2792b01bf1b2635d232dffaa10c884e824d2"}],"voice":{"language":"fr","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/fr_ch01_alley_alley_gum_look.ogg","fallback_language":""}},"voices-en.pck":{"bytes":61564652,"type":"application/octet-stream","sha256":"cc1fd79263874f0fd6d298072eb49ceee6a25e1838de332de4b4bb04e5b8ace9","startup":false,"parts":[{"path":"payload/voices-en.pck-00-d3898a00c1675987.gz","rawBytes":16777216,"compressedBytes":15222818,"sha256":"d3898a00c167598767fdfa8f9d82a5e9911e710f87faa1c0b6375f1505b5de32"},{"path":"payload/voices-en.pck-01-e35c2071c6ae483e.gz","rawBytes":16777216,"compressedBytes":15369331,"sha256":"e35c2071c6ae483ed0118f5813da3da8b2821dd43f14bcddd087c59952e916fb"},{"path":"payload/voices-en.pck-02-0f88562b88d2cbb8.gz","rawBytes":16777216,"compressedBytes":15182513,"sha256":"0f88562b88d2cbb87354755c537882f8a9a78a7454c7d37c97b69acc3449bae6"},{"path":"payload/voices-en.pck-03-5d89eba43f57e825.gz","rawBytes":11233004,"compressedBytes":9796522,"sha256":"5d89eba43f57e825388242ad1e2a0bef84889aee7dc1c56a8d62b7fe648b6be9"}],"voice":{"language":"en","sample_resource":"res://game/media/audio/voice/mature_dialogue/en/en_ch01_alley_alley_gum_look.ogg","fallback_language":""}},"video-fallback-logo_intro.pck":{"bytes":1239500,"type":"application/octet-stream","sha256":"476ad2b03c95180089c34290e74cc6fb7b9c846e39dee6b49366f1a3ab5e1662","startup":false,"parts":[{"path":"payload/video-fallback-logo_intro.pck-00-adf157105779db77.gz","rawBytes":1239500,"compressedBytes":1228294,"sha256":"adf157105779db773921eccfcb6fc47355e5d05bc2e59e1a03b8d5ab6bb71b16"}],"videoFallback":{"id":"logo_intro","sample_resource":"res://game/media/video/logo_intro.ogv"}},"video-fallback-intro_new_game.pck":{"bytes":5236816,"type":"application/octet-stream","sha256":"10937eb9621d191e6311bb76940b0dea4375b62cdf10841cae1af1e551cae838","startup":false,"parts":[{"path":"payload/video-fallback-intro_new_game.pck-00-9dd493e42bd6df1c.gz","rawBytes":5236816,"compressedBytes":5204579,"sha256":"9dd493e42bd6df1c034619befdda8a7d3c2c5677c98e8bd29f555335af1e189c"}],"videoFallback":{"id":"intro_new_game","sample_resource":"res://game/media/video/intro_new_game.ogv"}},"video-fallback-premium_main_background_loop.pck":{"bytes":474144,"type":"application/octet-stream","sha256":"d8140e8aafbe8c7e9d1ba6898193a3416a7ae65ed7d75c52c0de145e21b8da58","startup":false,"parts":[{"path":"payload/video-fallback-premium_main_background_loop.pck-00-d3cd241df8cdd6ca.gz","rawBytes":474144,"compressedBytes":470902,"sha256":"d3cd241df8cdd6ca7d7e559116c68e069fa6b6b2b49569acee2249bcd8e2596d"}],"videoFallback":{"id":"premium_main_background_loop","sample_resource":"res://game/media/video/premium_main_background_loop.ogv"}},"video-fallback-intro_new_game_en.pck":{"bytes":5174900,"type":"application/octet-stream","sha256":"de696a7d2a11929e2b9e20fa6a756e02156caaca6512bf635612ef1680b0a449","startup":false,"parts":[{"path":"payload/video-fallback-intro_new_game_en.pck-00-1b134cf11bed71a4.gz","rawBytes":5174900,"compressedBytes":5143271,"sha256":"1b134cf11bed71a4b9049ac5842db5f45b882abc70184b0409bfe8d7704885bc"}],"videoFallback":{"id":"intro_new_game_en","sample_resource":"res://game/media/video/intro_new_game_en.ogv"}},"chapter-content.pck":{"bytes":260816076,"type":"application/octet-stream","sha256":"8341c53a34b76daedfd30bf29a8a98812763291a9af9d28a7fe6fdf3177682e4","startup":false,"parts":[{"path":"payload/chapter-content.pck-00-54ecd86245d57407.gz","rawBytes":16777216,"compressedBytes":16722444,"sha256":"54ecd86245d57407290e18bc3e27f49a54321efd5c96602a7b6ccdf5e3296777"},{"path":"payload/chapter-content.pck-01-d721ffd7af7450d9.gz","rawBytes":16777216,"compressedBytes":16673847,"sha256":"d721ffd7af7450d9872141ab68fd33e913c18afe7c6dcfff90839568b89735bc"},{"path":"payload/chapter-content.pck-02-67953b7b8fb6c20f.gz","rawBytes":16777216,"compressedBytes":16716405,"sha256":"67953b7b8fb6c20fa9ac0d39f542398e9ece12b0726abacc609b8528b049c7b6"},{"path":"payload/chapter-content.pck-03-b19f1e1ea8892d2a.gz","rawBytes":16777216,"compressedBytes":16710494,"sha256":"b19f1e1ea8892d2ac1ed17fdf8419fc8ba15e12253746296d51264d49b8a431f"},{"path":"payload/chapter-content.pck-04-ae090a59bead989c.gz","rawBytes":16777216,"compressedBytes":16673259,"sha256":"ae090a59bead989c893fc5dd050b3296ddb03b9ce1b363eecf45b90ee9041043"},{"path":"payload/chapter-content.pck-05-c6cb128e6d03d548.gz","rawBytes":16777216,"compressedBytes":16699113,"sha256":"c6cb128e6d03d5484d8f307bce266c494789c1c41ee2155976400c79b288a7e6"},{"path":"payload/chapter-content.pck-06-9e36f8c329dcbefc.gz","rawBytes":16777216,"compressedBytes":16725564,"sha256":"9e36f8c329dcbefc609e8b86b24d126c8ec610b5202d19b02965c108955d2047"},{"path":"payload/chapter-content.pck-07-a54b3d563ff4ced9.gz","rawBytes":16777216,"compressedBytes":16706709,"sha256":"a54b3d563ff4ced9aae82b28b1754f30109b68f1d6a72ffae39846607cfc8db4"},{"path":"payload/chapter-content.pck-08-9e26e06d80871a38.gz","rawBytes":16777216,"compressedBytes":16730500,"sha256":"9e26e06d80871a388d2ed63db4a046391184394544a36f0ed97320f93c2076aa"},{"path":"payload/chapter-content.pck-09-58ed0dcd0311c62f.gz","rawBytes":16777216,"compressedBytes":16694508,"sha256":"58ed0dcd0311c62fb250a8be65ba136246a1be6a28df438ff73e3de9f1e31974"},{"path":"payload/chapter-content.pck-10-c25165b76902cc26.gz","rawBytes":16777216,"compressedBytes":16714572,"sha256":"c25165b76902cc262196dca2d8abc607f3aa0b61f52276fbb163d385466479e3"},{"path":"payload/chapter-content.pck-11-a268b77963b9156b.gz","rawBytes":16777216,"compressedBytes":16689939,"sha256":"a268b77963b9156bcd5587e31887c0475491e7968305687aa22ec8980af2def4"},{"path":"payload/chapter-content.pck-12-9543448b957d6902.gz","rawBytes":16777216,"compressedBytes":16713742,"sha256":"9543448b957d6902c70b4ea2904de7101cea78c908338638304912b6d440fdc5"},{"path":"payload/chapter-content.pck-13-d7b2bf1ccf112d18.gz","rawBytes":16777216,"compressedBytes":16746498,"sha256":"d7b2bf1ccf112d184b92fe23af351a319c0d130a514590d6740c96faee7e39cf"},{"path":"payload/chapter-content.pck-14-78361c9b47fbccac.gz","rawBytes":16777216,"compressedBytes":16105533,"sha256":"78361c9b47fbccacfcd159f915940febadfd11d1907d9f3bc02b6c0558c43164"},{"path":"payload/chapter-content.pck-15-0fe797619f10fc94.gz","rawBytes":9157836,"compressedBytes":8772658,"sha256":"0fe797619f10fc94b2e5881a99c65ef6ef91ca0fd9aa266bacc7b0548f05dfb0"}],"chapter":{"sample_resources":["res://game/art/variants/refonte/neon_dragon/neon-dragon.png"],"stage":"bar"}},"chapter-remainder.pck":{"bytes":254526468,"type":"application/octet-stream","sha256":"35b7a68f48fb6dd29190bb770410fec94d009164a30dbcb6c767bc1a0befd44e","startup":false,"parts":[{"path":"payload/chapter-remainder.pck-00-4c0e0758a5117220.gz","rawBytes":16777216,"compressedBytes":16588273,"sha256":"4c0e0758a51172200588f5c2d94f1a56757f100025702782a12b2dbe26be92f5"},{"path":"payload/chapter-remainder.pck-01-1aeaf402308a56e6.gz","rawBytes":16777216,"compressedBytes":16692217,"sha256":"1aeaf402308a56e618ca747ec9a4b0dc84dec848c1604c4fe9b7e188a3ad224c"},{"path":"payload/chapter-remainder.pck-02-8a9219f52b9ed468.gz","rawBytes":16777216,"compressedBytes":16676233,"sha256":"8a9219f52b9ed468a15008cbe79e42f60d3861b6c7a3917d5184b9e3c548c12f"},{"path":"payload/chapter-remainder.pck-03-6ef537d79a501f47.gz","rawBytes":16777216,"compressedBytes":16693534,"sha256":"6ef537d79a501f4722bb8b6754460ee05410e04884941a5a82e50b110a055242"},{"path":"payload/chapter-remainder.pck-04-2f94d4a3480c8c7b.gz","rawBytes":16777216,"compressedBytes":16677904,"sha256":"2f94d4a3480c8c7b3a98b94eb72c3b3340372c6b49ba53f007e422991094cb6c"},{"path":"payload/chapter-remainder.pck-05-8d7c21a859ceab36.gz","rawBytes":16777216,"compressedBytes":16696593,"sha256":"8d7c21a859ceab36551db621419291677bb3ac8e4758844f7a48c7885fb968f0"},{"path":"payload/chapter-remainder.pck-06-a13b83a01c05c374.gz","rawBytes":16777216,"compressedBytes":16698852,"sha256":"a13b83a01c05c37415a243cfe95ac98af1580b990b36aee3d3447a404b994ca3"},{"path":"payload/chapter-remainder.pck-07-eb3e7910be0f2cd1.gz","rawBytes":16777216,"compressedBytes":16694296,"sha256":"eb3e7910be0f2cd172249339ae95261ab72e106b254e0bbcee57d3fa34f6e97e"},{"path":"payload/chapter-remainder.pck-08-04b638892fa01064.gz","rawBytes":16777216,"compressedBytes":16676467,"sha256":"04b638892fa01064b62ec941006acd905fc74c936a27ce91d756cc50b9242eaf"},{"path":"payload/chapter-remainder.pck-09-6f93857f7d0e4d6c.gz","rawBytes":16777216,"compressedBytes":16721323,"sha256":"6f93857f7d0e4d6cf8d278510675d71e0b186267cbf27c9a3426f25ab6a26fd1"},{"path":"payload/chapter-remainder.pck-10-28404af0b43fb234.gz","rawBytes":16777216,"compressedBytes":16737597,"sha256":"28404af0b43fb234564bd3571ee546b0b5a40919ff0dde0ab3fda41d0e15716d"},{"path":"payload/chapter-remainder.pck-11-4b4465570c64491c.gz","rawBytes":16777216,"compressedBytes":16729333,"sha256":"4b4465570c64491c7b54cb2c57d4d5d424a280297c7bff040a69e90aa47d4cff"},{"path":"payload/chapter-remainder.pck-12-f7471d8076c261db.gz","rawBytes":16777216,"compressedBytes":16741329,"sha256":"f7471d8076c261db2675d97d35de143a6682dde4a84efc525c43d41d48ec6aed"},{"path":"payload/chapter-remainder.pck-13-7213aedd0aac792b.gz","rawBytes":16777216,"compressedBytes":16437942,"sha256":"7213aedd0aac792bc00d7efc31f14b963d20010c4d8ad0fc53a397947a24bca6"},{"path":"payload/chapter-remainder.pck-14-d8fb6bcbe1fc5363.gz","rawBytes":16777216,"compressedBytes":16611470,"sha256":"d8fb6bcbe1fc5363451f0683c83e4ee723d18856fa8e8149cc787f273a099d57"},{"path":"payload/chapter-remainder.pck-15-f64bb0cd5701d623.gz","rawBytes":2868228,"compressedBytes":2587843,"sha256":"f64bb0cd5701d623e9cfcfdd5a554bdf1daa6ef79f1df77e55b58df9d3981654"}],"chapter":{"sample_resources":["res://game/art/variants/scenes/main_street/main_street_main_1_hd.webp","res://game/art/variants/scenes/main_alley/alley.main_hd.webp","res://game/art/variants/scenes/main_roboshack/roboshack_main_hd.webp","res://game/art/variants/scenes/main_sperm_bank/sperm_bank_main_hd.webp","res://game/art/sprites/props/ch01/staff_room/conveyor.png"],"stage":"remainder"}}});
