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
})({"index.wasm":{"bytes":39514754,"type":"application/wasm","sha256":"fc74679e3b97f76878947fcd4fbe1268cbfa6188182a2e33bbc3f5dc9bfa57d0","startup":true,"parts":[{"path":"payload/index.wasm-00-1ab08cebb48beff4.gz","rawBytes":39514754,"compressedBytes":10170592,"sha256":"1ab08cebb48beff4254d14fe2f03c6ee8aa17aba46240e92cce2e326f57fc1d5"}]},"index.pck":{"bytes":27256304,"type":"application/octet-stream","sha256":"df3b007dd999d5174cd03856ed223c70345e45c052d02ad1909cd77aeeaaa5af","startup":true,"parts":[{"path":"payload/index.pck-00-398fbd0353b8383b.gz","rawBytes":16777216,"compressedBytes":16159153,"sha256":"398fbd0353b8383b584f111061d9e1a52f9855e6240fdbc7de1776cd8de1a17d"},{"path":"payload/index.pck-01-98c73ed039f28d3f.gz","rawBytes":10479088,"compressedBytes":4348222,"sha256":"98c73ed039f28d3f08beb0618f679a790add394847605e74a92c3796e95c1ed1"}]},"voices-fr.pck":{"bytes":72835620,"type":"application/octet-stream","sha256":"85f6683c6561415818230a7f824b528da88beb5582b9209604c9fdcd3712c885","startup":false,"parts":[{"path":"payload/voices-fr.pck-00-1c9c8f8d34cc83c3.gz","rawBytes":16777216,"compressedBytes":14527541,"sha256":"1c9c8f8d34cc83c3034b272116ec57b9341ff9669a803b96ec1b181176a51c2c"},{"path":"payload/voices-fr.pck-01-260341453dc5fcd3.gz","rawBytes":16777216,"compressedBytes":14696848,"sha256":"260341453dc5fcd39eab98b369636b248fc4a56263faef36c3c891b148d05430"},{"path":"payload/voices-fr.pck-02-fba93c0409da6121.gz","rawBytes":16777216,"compressedBytes":15332598,"sha256":"fba93c0409da61216831653cc05d96ffa4d503d7ed7a4af06c1523d4ffba6a31"},{"path":"payload/voices-fr.pck-03-bb492934a7b3fce4.gz","rawBytes":16777216,"compressedBytes":15539822,"sha256":"bb492934a7b3fce4716d331c388cb2390ba5ec50d0bc432729eef16b89cd7be7"},{"path":"payload/voices-fr.pck-04-ae871fe08168386f.gz","rawBytes":5726756,"compressedBytes":4974886,"sha256":"ae871fe08168386fd52611752eae2792b01bf1b2635d232dffaa10c884e824d2"}],"voice":{"language":"fr","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/fr_ch01_alley_alley_gum_look.ogg","fallback_language":""}},"voices-en.pck":{"bytes":61564652,"type":"application/octet-stream","sha256":"cc1fd79263874f0fd6d298072eb49ceee6a25e1838de332de4b4bb04e5b8ace9","startup":false,"parts":[{"path":"payload/voices-en.pck-00-d3898a00c1675987.gz","rawBytes":16777216,"compressedBytes":15222818,"sha256":"d3898a00c167598767fdfa8f9d82a5e9911e710f87faa1c0b6375f1505b5de32"},{"path":"payload/voices-en.pck-01-e35c2071c6ae483e.gz","rawBytes":16777216,"compressedBytes":15369331,"sha256":"e35c2071c6ae483ed0118f5813da3da8b2821dd43f14bcddd087c59952e916fb"},{"path":"payload/voices-en.pck-02-0f88562b88d2cbb8.gz","rawBytes":16777216,"compressedBytes":15182513,"sha256":"0f88562b88d2cbb87354755c537882f8a9a78a7454c7d37c97b69acc3449bae6"},{"path":"payload/voices-en.pck-03-5d89eba43f57e825.gz","rawBytes":11233004,"compressedBytes":9796522,"sha256":"5d89eba43f57e825388242ad1e2a0bef84889aee7dc1c56a8d62b7fe648b6be9"}],"voice":{"language":"en","sample_resource":"res://game/media/audio/voice/mature_dialogue/en/en_ch01_alley_alley_gum_look.ogg","fallback_language":""}},"video-fallback-logo_intro.pck":{"bytes":1239500,"type":"application/octet-stream","sha256":"476ad2b03c95180089c34290e74cc6fb7b9c846e39dee6b49366f1a3ab5e1662","startup":false,"parts":[{"path":"payload/video-fallback-logo_intro.pck-00-adf157105779db77.gz","rawBytes":1239500,"compressedBytes":1228294,"sha256":"adf157105779db773921eccfcb6fc47355e5d05bc2e59e1a03b8d5ab6bb71b16"}],"videoFallback":{"id":"logo_intro","sample_resource":"res://game/media/video/logo_intro.ogv"}},"video-fallback-intro_new_game.pck":{"bytes":5236816,"type":"application/octet-stream","sha256":"10937eb9621d191e6311bb76940b0dea4375b62cdf10841cae1af1e551cae838","startup":false,"parts":[{"path":"payload/video-fallback-intro_new_game.pck-00-9dd493e42bd6df1c.gz","rawBytes":5236816,"compressedBytes":5204579,"sha256":"9dd493e42bd6df1c034619befdda8a7d3c2c5677c98e8bd29f555335af1e189c"}],"videoFallback":{"id":"intro_new_game","sample_resource":"res://game/media/video/intro_new_game.ogv"}},"video-fallback-premium_main_background_loop.pck":{"bytes":474144,"type":"application/octet-stream","sha256":"d8140e8aafbe8c7e9d1ba6898193a3416a7ae65ed7d75c52c0de145e21b8da58","startup":false,"parts":[{"path":"payload/video-fallback-premium_main_background_loop.pck-00-d3cd241df8cdd6ca.gz","rawBytes":474144,"compressedBytes":470902,"sha256":"d3cd241df8cdd6ca7d7e559116c68e069fa6b6b2b49569acee2249bcd8e2596d"}],"videoFallback":{"id":"premium_main_background_loop","sample_resource":"res://game/media/video/premium_main_background_loop.ogv"}},"video-fallback-intro_new_game_en.pck":{"bytes":5174900,"type":"application/octet-stream","sha256":"de696a7d2a11929e2b9e20fa6a756e02156caaca6512bf635612ef1680b0a449","startup":false,"parts":[{"path":"payload/video-fallback-intro_new_game_en.pck-00-1b134cf11bed71a4.gz","rawBytes":5174900,"compressedBytes":5143271,"sha256":"1b134cf11bed71a4b9049ac5842db5f45b882abc70184b0409bfe8d7704885bc"}],"videoFallback":{"id":"intro_new_game_en","sample_resource":"res://game/media/video/intro_new_game_en.ogv"}},"chapter-content.pck":{"bytes":265202468,"type":"application/octet-stream","sha256":"e0b70a377c983705485288abb11afb115d5263dad96c2a9d92454c2105c974b3","startup":false,"parts":[{"path":"payload/chapter-content.pck-00-3e08e98855bf7fbf.gz","rawBytes":16777216,"compressedBytes":16722444,"sha256":"3e08e98855bf7fbf8da3b501723e7e4c30af6a91b460d2507d6f3694994b40a8"},{"path":"payload/chapter-content.pck-01-2912a6939e48ffeb.gz","rawBytes":16777216,"compressedBytes":16589382,"sha256":"2912a6939e48ffebbd86f941e6d4ba7e6ffe3cd5c7b2252725feb86175740c40"},{"path":"payload/chapter-content.pck-02-0038c80e544f089d.gz","rawBytes":16777216,"compressedBytes":16703124,"sha256":"0038c80e544f089dd5368768283b33d780b297bd37d198c9e8f6f17f5e1d83ba"},{"path":"payload/chapter-content.pck-03-81163333cd3f7274.gz","rawBytes":16777216,"compressedBytes":16753476,"sha256":"81163333cd3f72742c5eaddc7563c22433613fd2a35cfb316d954b2e5f613d06"},{"path":"payload/chapter-content.pck-04-0c7dd9c7f9c7839c.gz","rawBytes":16777216,"compressedBytes":16713977,"sha256":"0c7dd9c7f9c7839c3a74440befa0a40dd72c61ce0bba9e806bf036fdaec4ed3e"},{"path":"payload/chapter-content.pck-05-bf4becdd14fe0e4a.gz","rawBytes":16777216,"compressedBytes":16745961,"sha256":"bf4becdd14fe0e4ae2d13e3f1c026aeee3786af8ca31ff3678e0fc34399a5523"},{"path":"payload/chapter-content.pck-06-c8d4033824fa5466.gz","rawBytes":16777216,"compressedBytes":16727197,"sha256":"c8d4033824fa5466cf33eca538a59f5b10d5058ca60bc1fe3ab8f98912d2930f"},{"path":"payload/chapter-content.pck-07-86e65adb9de13075.gz","rawBytes":16777216,"compressedBytes":16499999,"sha256":"86e65adb9de13075339d4257288d4d7f2330ca77e02163ee1d3d8deef600550c"},{"path":"payload/chapter-content.pck-08-7b399fa09c81d957.gz","rawBytes":16777216,"compressedBytes":16655406,"sha256":"7b399fa09c81d9578d651893365ea969eda2705a1b44d973cf3e82917847abfb"},{"path":"payload/chapter-content.pck-09-78c7567b9515c1cf.gz","rawBytes":16777216,"compressedBytes":16715684,"sha256":"78c7567b9515c1cf229d567d8ddd1fab43bc51ecfa619b69fba249b17178e76a"},{"path":"payload/chapter-content.pck-10-f00d598b4c0a53e0.gz","rawBytes":16777216,"compressedBytes":16721750,"sha256":"f00d598b4c0a53e097d68ed412e57b75b3affdadd5c97a88f9d881ac88567534"},{"path":"payload/chapter-content.pck-11-9bd3579f7a1657e1.gz","rawBytes":16777216,"compressedBytes":16607312,"sha256":"9bd3579f7a1657e121fdd6ffd6730da48a4eafc081a0f23665eb8be1719b6b18"},{"path":"payload/chapter-content.pck-12-74693ff3dd671297.gz","rawBytes":16777216,"compressedBytes":16705947,"sha256":"74693ff3dd67129731b93bd728ec00488d7e4084aaf46c749cb6e1f20dbea485"},{"path":"payload/chapter-content.pck-13-5c322f68f393144a.gz","rawBytes":16777216,"compressedBytes":16773003,"sha256":"5c322f68f393144ad8899d765d4dd5962d9d7051827afd4c5ee97268f69a8bfb"},{"path":"payload/chapter-content.pck-14-326fbb87fb1480f7.gz","rawBytes":16777216,"compressedBytes":16276082,"sha256":"326fbb87fb1480f76be46f69afbefae63af4e53e5fd39e25a0715cfbd4dc78d2"},{"path":"payload/chapter-content.pck-15-2b9880be82fd5dd5.gz","rawBytes":13544228,"compressedBytes":13060755,"sha256":"2b9880be82fd5dd5d7850767414e373df7e15d22fa3a17f24700e9ecb42b5134"}],"chapter":{"sample_resources":["res://game/art/variants/refonte/neon_dragon/neon-dragon.png","res://game/art/variants/scenes/main_street/main_street_main_1_hd.webp","res://game/art/variants/scenes/main_alley/alley.main_hd.webp","res://game/art/variants/scenes/main_roboshack/roboshack_main_hd.webp","res://game/art/variants/scenes/main_sperm_bank/sperm_bank_main_hd.webp","res://game/art/sprites/props/ch01/staff_room/conveyor.png"]}}});
