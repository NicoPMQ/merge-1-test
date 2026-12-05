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
})({"index.wasm":{"bytes":39514754,"type":"application/wasm","sha256":"fc74679e3b97f76878947fcd4fbe1268cbfa6188182a2e33bbc3f5dc9bfa57d0","startup":true,"parts":[{"path":"payload/index.wasm-00-1ab08cebb48beff4.gz","rawBytes":39514754,"compressedBytes":10170592,"sha256":"1ab08cebb48beff4254d14fe2f03c6ee8aa17aba46240e92cce2e326f57fc1d5"}]},"index.pck":{"bytes":71349248,"type":"application/octet-stream","sha256":"7ebcc3f2f69d33969a549547235bb2d7e25e34b802a25ce9e4631c1acbeb2cb2","startup":true,"parts":[{"path":"payload/index.pck-00-fc24ef2d6c2afee0.gz","rawBytes":16777216,"compressedBytes":15284915,"sha256":"fc24ef2d6c2afee035680819de99fe7578cc7193e335cb4f541b6f8dd9dfd07a"},{"path":"payload/index.pck-01-dc40dbb35a0bcd98.gz","rawBytes":16777216,"compressedBytes":16062225,"sha256":"dc40dbb35a0bcd98f33a322099222f41eb6b866315abbffbf954d3994bfeaa08"},{"path":"payload/index.pck-02-ab0a26f0ebb4776c.gz","rawBytes":16777216,"compressedBytes":15835844,"sha256":"ab0a26f0ebb4776cd15ff1e6c80738fa6501f41793dc8fd29fbf4a5667b5b424"},{"path":"payload/index.pck-03-2e0158c2a3d437b0.gz","rawBytes":16777216,"compressedBytes":12265227,"sha256":"2e0158c2a3d437b0227f781c1741cbdd53d7d267b2e4d1e49d2fbdd2836c7454"},{"path":"payload/index.pck-04-c244df4971d2be98.gz","rawBytes":4240384,"compressedBytes":1767116,"sha256":"c244df4971d2be9839a67e7144670296a002eb69f7b322772be14ecb407c5f27"}]},"voices-fr.pck":{"bytes":72835620,"type":"application/octet-stream","sha256":"85f6683c6561415818230a7f824b528da88beb5582b9209604c9fdcd3712c885","startup":false,"parts":[{"path":"payload/voices-fr.pck-00-1c9c8f8d34cc83c3.gz","rawBytes":16777216,"compressedBytes":14527541,"sha256":"1c9c8f8d34cc83c3034b272116ec57b9341ff9669a803b96ec1b181176a51c2c"},{"path":"payload/voices-fr.pck-01-260341453dc5fcd3.gz","rawBytes":16777216,"compressedBytes":14696848,"sha256":"260341453dc5fcd39eab98b369636b248fc4a56263faef36c3c891b148d05430"},{"path":"payload/voices-fr.pck-02-fba93c0409da6121.gz","rawBytes":16777216,"compressedBytes":15332598,"sha256":"fba93c0409da61216831653cc05d96ffa4d503d7ed7a4af06c1523d4ffba6a31"},{"path":"payload/voices-fr.pck-03-bb492934a7b3fce4.gz","rawBytes":16777216,"compressedBytes":15539822,"sha256":"bb492934a7b3fce4716d331c388cb2390ba5ec50d0bc432729eef16b89cd7be7"},{"path":"payload/voices-fr.pck-04-ae871fe08168386f.gz","rawBytes":5726756,"compressedBytes":4974886,"sha256":"ae871fe08168386fd52611752eae2792b01bf1b2635d232dffaa10c884e824d2"}],"voice":{"language":"fr","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/fr_ch01_alley_alley_gum_look.ogg","fallback_language":""}},"voices-en.pck":{"bytes":61542204,"type":"application/octet-stream","sha256":"e75b852941cc47ed8fde8ccf09541f62dc501faf7d293bed9d632516e6fc4407","startup":false,"parts":[{"path":"payload/voices-en.pck-00-e27853255c4c0692.gz","rawBytes":16777216,"compressedBytes":15222830,"sha256":"e27853255c4c06924404593cd3aeb3eff984cac41a8f8becb0424807c34be2bb"},{"path":"payload/voices-en.pck-01-e35c2071c6ae483e.gz","rawBytes":16777216,"compressedBytes":15369331,"sha256":"e35c2071c6ae483ed0118f5813da3da8b2821dd43f14bcddd087c59952e916fb"},{"path":"payload/voices-en.pck-02-cf8e2c05a320056f.gz","rawBytes":16777216,"compressedBytes":15183028,"sha256":"cf8e2c05a320056f767ff69b05bdb6bd2ecf6f3dac99c0695e1e35c75cfe4f6a"},{"path":"payload/voices-en.pck-03-3740e522822aee9f.gz","rawBytes":11210556,"compressedBytes":9774321,"sha256":"3740e522822aee9f3ffeae4811701b6e3ce8c21737ad859a03d2d9054d675077"}],"voice":{"language":"en","sample_resource":"res://game/media/audio/voice/mature_dialogue/en/en_ch01_alley_alley_gum_look.ogg","fallback_language":""}},"video-fallback-logo_intro.pck":{"bytes":1239500,"type":"application/octet-stream","sha256":"476ad2b03c95180089c34290e74cc6fb7b9c846e39dee6b49366f1a3ab5e1662","startup":false,"parts":[{"path":"payload/video-fallback-logo_intro.pck-00-adf157105779db77.gz","rawBytes":1239500,"compressedBytes":1228294,"sha256":"adf157105779db773921eccfcb6fc47355e5d05bc2e59e1a03b8d5ab6bb71b16"}],"videoFallback":{"id":"logo_intro","sample_resource":"res://game/media/video/logo_intro.ogv"}},"video-fallback-intro_new_game.pck":{"bytes":4526672,"type":"application/octet-stream","sha256":"20bb7ead9878302029ca1b40af11927e7a0b8f70601f75884cd32a049d3b4e89","startup":false,"parts":[{"path":"payload/video-fallback-intro_new_game.pck-00-6e9d92bb5f412296.gz","rawBytes":4526672,"compressedBytes":4504554,"sha256":"6e9d92bb5f412296d1971b2e2fa76786afc12e25e88fd4709091edb901623886"}],"videoFallback":{"id":"intro_new_game","sample_resource":"res://game/media/video/intro_new_game.ogv"}},"video-fallback-premium_main_background_loop.pck":{"bytes":474144,"type":"application/octet-stream","sha256":"d8140e8aafbe8c7e9d1ba6898193a3416a7ae65ed7d75c52c0de145e21b8da58","startup":false,"parts":[{"path":"payload/video-fallback-premium_main_background_loop.pck-00-d3cd241df8cdd6ca.gz","rawBytes":474144,"compressedBytes":470902,"sha256":"d3cd241df8cdd6ca7d7e559116c68e069fa6b6b2b49569acee2249bcd8e2596d"}],"videoFallback":{"id":"premium_main_background_loop","sample_resource":"res://game/media/video/premium_main_background_loop.ogv"}},"video-fallback-intro_new_game_en.pck":{"bytes":4597492,"type":"application/octet-stream","sha256":"0ce195930e0c07d27da035f67a27c29968516d069b86348afa19a35b5abc66ee","startup":false,"parts":[{"path":"payload/video-fallback-intro_new_game_en.pck-00-b1222744d15d5771.gz","rawBytes":4597492,"compressedBytes":4575454,"sha256":"b1222744d15d577177189af7421f3edecb4e5933ac4204e9df4c371652d87857"}],"videoFallback":{"id":"intro_new_game_en","sample_resource":"res://game/media/video/intro_new_game_en.ogv"}},"chapter-content.pck":{"bytes":178968300,"type":"application/octet-stream","sha256":"fcc74e8977904a6d563b3e0e129c0fadbaa932aedcb69dea3f4f8d1ccdd2d670","startup":false,"parts":[{"path":"payload/chapter-content.pck-00-612de5b1d4076ffd.gz","rawBytes":16777216,"compressedBytes":16594972,"sha256":"612de5b1d4076ffd0356ddea3578d85dd33e9a5ddab5802d3e9006642b9bfa60"},{"path":"payload/chapter-content.pck-01-b77ea85ae7d1a123.gz","rawBytes":16777216,"compressedBytes":16626092,"sha256":"b77ea85ae7d1a123733ea6c0cb24c9f881fa523d003a4688d5f98aa94733f3bb"},{"path":"payload/chapter-content.pck-02-4ff5603c1f7387ac.gz","rawBytes":16777216,"compressedBytes":16642305,"sha256":"4ff5603c1f7387ac640c8ea0d1ea49735e7d42bb3cc3aed10d3c380b992d0b2e"},{"path":"payload/chapter-content.pck-03-debee3231d87c734.gz","rawBytes":16777216,"compressedBytes":16580824,"sha256":"debee3231d87c7345d886860c171375c731125961381b6f00f5b707e45def384"},{"path":"payload/chapter-content.pck-04-df4cdc9fcdd7d8b9.gz","rawBytes":16777216,"compressedBytes":16414983,"sha256":"df4cdc9fcdd7d8b922d2ea074c36f5cdfb77220081607ef8f79289bf891c34d3"},{"path":"payload/chapter-content.pck-05-a489e8cc0d5204f3.gz","rawBytes":16777216,"compressedBytes":16521389,"sha256":"a489e8cc0d5204f3bbd862a16491731d2006e8935aa1ea927cce548ecbf38cb0"},{"path":"payload/chapter-content.pck-06-cbbeb453f0c22e07.gz","rawBytes":16777216,"compressedBytes":16486480,"sha256":"cbbeb453f0c22e07fb711eda83c5fe1ed4a5dbe5dbdf051377f4c69ae3ef3d95"},{"path":"payload/chapter-content.pck-07-5256876baef852f1.gz","rawBytes":16777216,"compressedBytes":16434122,"sha256":"5256876baef852f11a2e1500662c2bd9a85d50507beaa7b5eb116007a2857bd4"},{"path":"payload/chapter-content.pck-08-256afbe5f73f3eb4.gz","rawBytes":16777216,"compressedBytes":16551145,"sha256":"256afbe5f73f3eb4a3229759aa03263ad0511637b64138fb5a491e2e8a63176b"},{"path":"payload/chapter-content.pck-09-b4a0c6f9092a2cc5.gz","rawBytes":16777216,"compressedBytes":16573867,"sha256":"b4a0c6f9092a2cc583200c05b386f0d4588774ebc79e41b8840b11160c743e67"},{"path":"payload/chapter-content.pck-10-2885159a40569929.gz","rawBytes":11196140,"compressedBytes":10856761,"sha256":"2885159a405699295887a273df818d0e2561cb7d47ffacf9d04f26b0fc5d5cc5"}],"chapter":{"sample_resources":["res://game/art/variants/refonte/neon_dragon/neon-dragon.png","res://game/art/variants/scenes/main_street/main_street_main_1_hd.webp","res://game/art/variants/scenes/main_alley/alley.main_hd.webp","res://game/art/variants/scenes/main_roboshack/roboshack_main_hd.webp","res://game/art/variants/scenes/main_sperm_bank/sperm_bank_main_hd.webp","res://game/art/sprites/props/ch01/staff_room/conveyor.png"]}}});
