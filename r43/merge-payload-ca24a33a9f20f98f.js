(function installMergePayloadFetch(payloads) {
    "use strict";

    const nativeFetch = window.fetch.bind(window);
    const mobile = window.matchMedia?.("(pointer: coarse)")?.matches === true;

    // Keep the reader and decoded prefix. On phones, a tab switch stops
    // requesting parts and handing chunks to Godot. Never pause boot or saves.
    function waitForPage(signal) {
        return new Promise((resolve, reject) => {
            function check() {
                if (document.hidden && !signal?.aborted) return;
                document.removeEventListener("visibilitychange", check);
                signal?.removeEventListener("abort", check);
                if (signal?.aborted) reject(signal.reason);
                else resolve();
            }
            document.addEventListener("visibilitychange", check);
            signal?.addEventListener("abort", check, {once:true});
            check();
        });
    }

    function transferTimeout(controller, remaining) {
        let timer, started;
        function update() {
            if (timer !== undefined) {
                clearTimeout(timer);
                remaining = Math.max(0,remaining-(performance.now()-started));
                timer = undefined;
            }
            if (!mobile || !document.hidden) {
                if (mobile) started = performance.now();
                timer = setTimeout(()=>controller.abort(), remaining);
            }
        }
        if (mobile) document.addEventListener("visibilitychange",update);
        update();
        return () => {
            if (mobile) document.removeEventListener("visibilitychange",update);
            clearTimeout(timer);
        };
    }
    const base = new URL("./", document.baseURI);
    const byPath = new Map(
        Object.entries(payloads).map(([path, spec]) => [new URL(path, base).pathname, spec]),
    );
    const locations = ["street", "alley", "roboshack", "sperm_bank", "staff_room"];
    const voices = Object.create(null);
    let voiceRooms = false;
    for (const [path, spec] of Object.entries(payloads)) {
        if (!spec.voice) continue;
        const {language, stage} = spec.voice;
        const key = stage ? language + "-" + stage : language;
        if (!["fr", "en"].includes(language) || (stage !== undefined && !locations.includes(stage)) ||
            path !== "voices-" + key + ".pck" || Object.hasOwn(voices, key))
            throw new Error("Paquet de voix inconnu " + path);
        if (stage) voiceRooms = true;
        voices[key] = {
            url: new URL(path, base).href,
            bytes: spec.bytes,
            sha256: spec.sha256,
            sample_resource: spec.voice.sample_resource,
            fallback_language: spec.voice.fallback_language,
        };
    }
    if (voiceRooms) for (const lang of ["fr", "en"]) {
        if (!voices[lang] || !locations.every(room => voices[lang + "-" + room] && payloads["chapter-" + room + ".pck"]))
            throw new Error("Découpage incomplet des voix " + lang);
    }
    const voiceManifest = JSON.stringify({
        version: 1,
        mode: Object.keys(voices).length > 0 ? "split" : "bundled",
        ...(voiceRooms ? { by_scene: true } : {}),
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
            const stopTimeout = transferTimeout(controller, 45000);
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
                stopTimeout();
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
            stream: (refresh, writeChunk, complete) => streamPayload(spec, refresh, writeChunk, complete, 3600000, blockSize) });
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
        const stopTimeout = transferTimeout(controller, timeoutMs);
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
            stopTimeout();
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
    if (Object.hasOwn(payloads, "chapter-street.pck")) {
        // Each scene owns its current download, observers and retry state.
        for (const stage of locations) {
            const filename = `chapter-${stage}.pck`;
            if (payloads[filename]?.chapter?.stage !== stage || Object.hasOwn(payloads, remainderFilename)) {
                throw new Error(`Découpage du chapitre invalide pour ${filename}.`);
            }
            Object.defineProperty(window, `MergeScene_${stage}`, { value: chapterBridge(filename) });
        }
    } else if (Object.hasOwn(payloads, remainderFilename)) {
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
        const pause = mobile && spec.startup === false;
        const local = pause && !signal ? new AbortController() : null;
        if (local) signal = local.signal;
        let cancelled = false;
        let index = 0;
        let reader = null;
        let decodedLength = 0;
        let activePart = "";

        return new ReadableStream({
            async pull(controller) {
                try {
                    while (index < spec.parts.length) {
                        if (pause && document.hidden) await waitForPage(signal);
                        if (cancelled) return;
                        if (signal?.aborted) throw signal.reason;
                        const part = spec.parts[index];
                        activePart = part.path;
                        if (!reader) {
                            const response = await nativeFetch(new URL(part.path, base), { signal, cache: reload ? "reload" : "default" });
                            if (signal?.aborted || cancelled) {
                                void response.body?.cancel().catch(() => {});
                                if (cancelled) return;
                                throw signal.reason;
                            }
                            if (!response.ok || !response.body) {
                                throw new Error(`Le segment ${part.path} est indisponible (HTTP ${response.status}).`);
                            }
                            reader = segmentReader(response, part);
                            decodedLength = 0;
                            if (pause && document.hidden) await waitForPage(signal);
                            if (cancelled) return;
                        }

                        const chunk = await reader.read();
                        if (pause && document.hidden) await waitForPage(signal);
                        if (cancelled) return;
                        if (signal?.aborted) throw signal.reason;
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
                cancelled = true;
                local?.abort(reason);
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
})({"index.wasm":{"bytes":39514754,"type":"application/wasm","sha256":"fc74679e3b97f76878947fcd4fbe1268cbfa6188182a2e33bbc3f5dc9bfa57d0","startup":true,"parts":[{"path":"payload/index.wasm-00-9a95728397de956a.gz","rawBytes":39514754,"compressedBytes":10170592,"sha256":"9a95728397de956a4953e6741f6e0ec45cf7020da40edfb29d0f490cace3ea30"}]},"index.pck":{"bytes":43865804,"type":"application/octet-stream","sha256":"90cba66163304cbf700b8e3a745c996e8dbceb1ca978a23fe1fab817a1d4cb7a","startup":true,"parts":[{"path":"payload/index.pck-00-d78ba2e882925c0a.gz","rawBytes":16777216,"compressedBytes":16225238,"sha256":"d78ba2e882925c0a45148e7c0a3d4fd08ea5aa8a41f038bd10feb43851a243d9"},{"path":"payload/index.pck-01-41e27158af9ac586.gz","rawBytes":16777216,"compressedBytes":9640827,"sha256":"41e27158af9ac5865575bbb26ceb41adb269b24fc62105ae4b8666a0404a1975"},{"path":"payload/index.pck-02-12b20a9ce37a4ca0.gz","rawBytes":10311372,"compressedBytes":6543540,"sha256":"12b20a9ce37a4ca0a0f6c8e4a3f72249c0b4c496a630570274dd35055f7685e2"}]},"voices-fr.pck":{"bytes":21635448,"type":"application/octet-stream","sha256":"0517db0cc1273a145e7c396c0150f7954713d7b24bf2d740d54ce3c55cb4f7c2","startup":false,"parts":[{"path":"payload/voices-fr.pck-00-dd58cc9b56aaf3fb.gz","rawBytes":16777216,"compressedBytes":14683127,"sha256":"dd58cc9b56aaf3fbf67e00194265708f5de94d61be05d1b5b4a1cf71bec4b8f4"},{"path":"payload/voices-fr.pck-01-3c4be10d6994a786.gz","rawBytes":4858232,"compressedBytes":4255961,"sha256":"3c4be10d6994a7862f97e435f46a71828ccd0fdae905aac9b31cbb5310838733"}],"voice":{"language":"fr","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/fr_ch01_alley_alley_gum_take_1.ogg","fallback_language":""}},"voices-fr-street.pck":{"bytes":15955936,"type":"application/octet-stream","sha256":"a5675a5865d639ca600be2af2278a210418f2e353f81eb0fd0fe26b50e250cfe","startup":false,"parts":[{"path":"payload/voices-fr-street.pck-00-2e1ea0190fad0f2e.gz","rawBytes":15955936,"compressedBytes":14306789,"sha256":"2e1ea0190fad0f2e9219976ddd9efca34632b197e74dbce3f18f13182a32d354"}],"voice":{"language":"fr","stage":"street","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/fr_ch01_street_atm_dialogue_no_card_1.ogg","fallback_language":""}},"voices-fr-alley.pck":{"bytes":5909072,"type":"application/octet-stream","sha256":"a8e25c6d540d9f434541eed841b9a94b053dcce10911e1798e26e28a52946629","startup":false,"parts":[{"path":"payload/voices-fr-alley.pck-00-3a6a2bce6591091b.gz","rawBytes":5909072,"compressedBytes":5364325,"sha256":"3a6a2bce6591091bbf342c270ec0b0497b2aca2a814a169e1e44d94f5d8864f5"}],"voice":{"language":"fr","stage":"alley","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/fr_ch01_alley_alley_gum_look.ogg","fallback_language":""}},"voices-fr-roboshack.pck":{"bytes":8306752,"type":"application/octet-stream","sha256":"e07752c88d7a0bce9a148e15f99b76cde9f037ad77840501d1a88f4d460a1c61","startup":false,"parts":[{"path":"payload/voices-fr-roboshack.pck-00-c9f2f928cb0ff4a5.gz","rawBytes":8306752,"compressedBytes":7501071,"sha256":"c9f2f928cb0ff4a5b3d55e2e60232049c8103a780645904c5c274a157a7350d3"}],"voice":{"language":"fr","stage":"roboshack","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/fr_ch01_roboshack_exit_street_look.ogg","fallback_language":""}},"voices-fr-sperm_bank.pck":{"bytes":10235052,"type":"application/octet-stream","sha256":"26189072a610beec2deee0bca7e9052d313d10cc5a69c19db998ed9140ca99a1","startup":false,"parts":[{"path":"payload/voices-fr-sperm_bank.pck-00-fe1b71e185c1f242.gz","rawBytes":10235052,"compressedBytes":9211612,"sha256":"fe1b71e185c1f2420111a09d43aa739cc20b716f4a96fdc0ed6aca6344c12f6d"}],"voice":{"language":"fr","stage":"sperm_bank","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/fr_ch01_sperm_bank_counter_look_1.ogg","fallback_language":""}},"voices-fr-staff_room.pck":{"bytes":10793828,"type":"application/octet-stream","sha256":"90689535b5ddb5cd57bac4b3d49ce4dc8139dd66110613b9d3e7bccefc6a729c","startup":false,"parts":[{"path":"payload/voices-fr-staff_room.pck-00-289fec9d37002cbd.gz","rawBytes":10793828,"compressedBytes":9559527,"sha256":"289fec9d37002cbde3d8b680223242dd876cb3e60594ab7e8bf2fc5dcab28ad2"}],"voice":{"language":"fr","stage":"staff_room","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/fr_ch01_bar_barman_dialogue_steak.ogg","fallback_language":""}},"voices-en.pck":{"bytes":18315312,"type":"application/octet-stream","sha256":"7b850f18b83b9f5b71f8ffeda83e1dbf6cdce157721c90c67705aab33e54ab04","startup":false,"parts":[{"path":"payload/voices-en.pck-00-e2c8f7bf3a45daac.gz","rawBytes":16777216,"compressedBytes":15172761,"sha256":"e2c8f7bf3a45daac0a6f21e3ad1bcd3db9f652e91eab96577ff6357869c86cfa"},{"path":"payload/voices-en.pck-01-075ec954a2c97489.gz","rawBytes":1538096,"compressedBytes":1244582,"sha256":"075ec954a2c97489f4ed8c7f9e3a33b9bc039a163878704e5e9a1c8cdbd98cc4"}],"voice":{"language":"en","sample_resource":"res://game/media/audio/voice/mature_dialogue/en/en_ch01_bar_bar_prop_chair_and_table_look_1.ogg","fallback_language":""}},"voices-en-street.pck":{"bytes":13895296,"type":"application/octet-stream","sha256":"d15716496623573790d70233e539c1452ad4e2be118cc1c41275895ec07a9111","startup":false,"parts":[{"path":"payload/voices-en-street.pck-00-e275ded1017b95d6.gz","rawBytes":13895296,"compressedBytes":12592434,"sha256":"e275ded1017b95d6a4f21e9bfcdd739ae13d1feae803a62a3380b9805e0df1c9"}],"voice":{"language":"en","stage":"street","sample_resource":"res://game/media/audio/voice/mature_dialogue/en/en_ch01_street_atm_dialogue_already_charged.ogg","fallback_language":""}},"voices-en-alley.pck":{"bytes":4165388,"type":"application/octet-stream","sha256":"43b9a68fb00fe366b15dc19bc36ed405f2c8c9864ddc0cb059ec9fdf3db9e3ff","startup":false,"parts":[{"path":"payload/voices-en-alley.pck-00-59b3d6c22f6c41d9.gz","rawBytes":4165388,"compressedBytes":3764213,"sha256":"59b3d6c22f6c41d94f2f39e5e3e84ae0b689ca0018a96ddfc8cc500817106ea0"}],"voice":{"language":"en","stage":"alley","sample_resource":"res://game/media/audio/voice/mature_dialogue/en/en_ch01_alley_alley_gum_look.ogg","fallback_language":""}},"voices-en-roboshack.pck":{"bytes":6108012,"type":"application/octet-stream","sha256":"bd0887cf6e26a22e811ef166efd703b2151167941d8dd8075148c5ec79688ad5","startup":false,"parts":[{"path":"payload/voices-en-roboshack.pck-00-577aea98263613a4.gz","rawBytes":6108012,"compressedBytes":5452188,"sha256":"577aea98263613a40eb21dbb8370f277da8358db53de12b994c9617d95d75535"}],"voice":{"language":"en","stage":"roboshack","sample_resource":"res://game/media/audio/voice/mature_dialogue/en/en_ch01_roboshack_exit_street_look.ogg","fallback_language":""}},"voices-en-sperm_bank.pck":{"bytes":8937908,"type":"application/octet-stream","sha256":"75d49f084b99295cc3d535faee7c1cc1c3345632fa5f3c90a71e1f2c7935d956","startup":false,"parts":[{"path":"payload/voices-en-sperm_bank.pck-00-60995b719e1c2077.gz","rawBytes":8937908,"compressedBytes":8034767,"sha256":"60995b719e1c2077d362a5d3a3f367d73418aaa1cde3efd0749c6ef0d8368f62"}],"voice":{"language":"en","stage":"sperm_bank","sample_resource":"res://game/media/audio/voice/mature_dialogue/en/en_ch01_bar_hero_use_with_item_alcool_bottle_full.ogg","fallback_language":""}},"voices-en-staff_room.pck":{"bytes":10143236,"type":"application/octet-stream","sha256":"c899ca5137718d3831beddf93d98a291682e01b24306c584ab167939dabfd175","startup":false,"parts":[{"path":"payload/voices-en-staff_room.pck-00-71b2dafb733bd859.gz","rawBytes":10143236,"compressedBytes":9111745,"sha256":"71b2dafb733bd8598430775d56757f436e863dbb66693e6da4288475f5b8d950"}],"voice":{"language":"en","stage":"staff_room","sample_resource":"res://game/media/audio/voice/mature_dialogue/en/en_ch01_bar_barman_dialogue_steak.ogg","fallback_language":""}},"video-fallback-logo_intro.pck":{"bytes":1239500,"type":"application/octet-stream","sha256":"844581fa5aadd104967fceba2dcfc952f15af2ceb98b082605b0c356edfd3ad7","startup":false,"parts":[{"path":"payload/video-fallback-logo_intro.pck-00-f7a06900df8b7573.gz","rawBytes":1239500,"compressedBytes":1228291,"sha256":"f7a06900df8b7573310a87b064f1672e9e5f67d28dd6250b6b9d3ef5806dba46"}],"videoFallback":{"id":"logo_intro","sample_resource":"res://game/media/video/logo_intro.ogv"}},"video-fallback-intro_new_game.pck":{"bytes":5236816,"type":"application/octet-stream","sha256":"4203f9ecb68595cdd29a81e24d036a87ef1af0514d57d9bc5d5fd193bc9133a6","startup":false,"parts":[{"path":"payload/video-fallback-intro_new_game.pck-00-fa23b5eabb47a428.gz","rawBytes":5236816,"compressedBytes":5204577,"sha256":"fa23b5eabb47a428263dd570a2198d596329ee762003e5eb4dac08e5991f9773"}],"videoFallback":{"id":"intro_new_game","sample_resource":"res://game/media/video/intro_new_game.ogv"}},"video-fallback-premium_main_background_loop.pck":{"bytes":474144,"type":"application/octet-stream","sha256":"38cebfd1df737dfba18004656b5ebd5835f991f3fe2e6b42a664d064381e1387","startup":false,"parts":[{"path":"payload/video-fallback-premium_main_background_loop.pck-00-090d3b3f4dffec61.gz","rawBytes":474144,"compressedBytes":470908,"sha256":"090d3b3f4dffec6147a310609a58683dd41111a2dd4f641c42c2dc8ae485f373"}],"videoFallback":{"id":"premium_main_background_loop","sample_resource":"res://game/media/video/premium_main_background_loop.ogv"}},"video-fallback-intro_new_game_en.pck":{"bytes":5174900,"type":"application/octet-stream","sha256":"dd306630722933db77da3d9623f7cce135ccd48aa264e86da24a9c40c41cd003","startup":false,"parts":[{"path":"payload/video-fallback-intro_new_game_en.pck-00-cd38be4beae51986.gz","rawBytes":5174900,"compressedBytes":5143263,"sha256":"cd38be4beae519867a4fb20767d2b71a4420c8d894188512d0f356937051f331"}],"videoFallback":{"id":"intro_new_game_en","sample_resource":"res://game/media/video/intro_new_game_en.ogv"}},"chapter-content.pck":{"bytes":931293404,"type":"application/octet-stream","sha256":"acd7a817018ab0339206557be4d6b71881a2ed95ce6c4ebb6024cd7114f9bf74","startup":false,"parts":[{"path":"payload/chapter-content.pck-00-88b84b508bd52192.gz","rawBytes":16777216,"compressedBytes":2671437,"sha256":"88b84b508bd521922505e83755fdcbbe13dc2bfb67178c6e1a48acc26af4ac80"},{"path":"payload/chapter-content.pck-01-886a00e4aa12c291.gz","rawBytes":16777216,"compressedBytes":2380397,"sha256":"886a00e4aa12c2910032c9421d7dab804fa36848091491df483550730acea182"},{"path":"payload/chapter-content.pck-02-b46ce557da591211.gz","rawBytes":16777216,"compressedBytes":1989477,"sha256":"b46ce557da591211f3af498ad453e3d20a095ea04bf158913d80acbaac340312"},{"path":"payload/chapter-content.pck-03-f55b0ddff23eacda.gz","rawBytes":16777216,"compressedBytes":1867506,"sha256":"f55b0ddff23eacda5e0e3ebc05c5a2337f5f403530f9f1f3b7185aafc795ffd5"},{"path":"payload/chapter-content.pck-04-e19d80889da6ea2a.gz","rawBytes":16777216,"compressedBytes":2044009,"sha256":"e19d80889da6ea2a26092b1278de7e550417fba02b1478f96a0d987f8daaa912"},{"path":"payload/chapter-content.pck-05-4df7f7fcb0ae7528.gz","rawBytes":16777216,"compressedBytes":1995417,"sha256":"4df7f7fcb0ae7528c24b5dc673e9fc89dc893ad350a75452779e5145bfc55e3a"},{"path":"payload/chapter-content.pck-06-c69a95ac799ae428.gz","rawBytes":16777216,"compressedBytes":1970149,"sha256":"c69a95ac799ae4288593549b435e87624d3aabae1fcdb57a4382fdd3b92efc82"},{"path":"payload/chapter-content.pck-07-259e853aa8bf15b0.gz","rawBytes":16777216,"compressedBytes":2029104,"sha256":"259e853aa8bf15b0da3ebd9b79b4ace8accfaf5fd82601d312df4f504ee6e57c"},{"path":"payload/chapter-content.pck-08-1099a44b9d43680d.gz","rawBytes":16777216,"compressedBytes":2036241,"sha256":"1099a44b9d43680da41b76e350ee05dc7b5fa78d13d7543ccc748d732e0b40a2"},{"path":"payload/chapter-content.pck-09-a449bb095ba99b1d.gz","rawBytes":16777216,"compressedBytes":1900465,"sha256":"a449bb095ba99b1deceef32ac9bf5d7553bedff0ca5d99f77ca805148d50435b"},{"path":"payload/chapter-content.pck-10-966e89002ddb2ae3.gz","rawBytes":16777216,"compressedBytes":2044684,"sha256":"966e89002ddb2ae3973cf396bb68cc0b1dce661a835a5074ae2bd253147b64f7"},{"path":"payload/chapter-content.pck-11-e74a65e83c752a39.gz","rawBytes":16777216,"compressedBytes":2003218,"sha256":"e74a65e83c752a39738c54dddcf6faba9f69bbcb876ea811abc2b17207130f1d"},{"path":"payload/chapter-content.pck-12-cc816b91e891f8c6.gz","rawBytes":16777216,"compressedBytes":1630471,"sha256":"cc816b91e891f8c615d19f16729de98c50d6bc1e2321236d23bf8206a841fa9f"},{"path":"payload/chapter-content.pck-13-0c1364fcb4d55c62.gz","rawBytes":16777216,"compressedBytes":1978017,"sha256":"0c1364fcb4d55c6289684a626c9b0a6f3fb7349daad4e08b1e481dc0fde0f901"},{"path":"payload/chapter-content.pck-14-a2893daf7f58c47e.gz","rawBytes":16777216,"compressedBytes":1722046,"sha256":"a2893daf7f58c47ed7cc2c996a4a348d69ddb3e37c5febe57486d718b076a9bc"},{"path":"payload/chapter-content.pck-15-826c5970dc67d1b7.gz","rawBytes":16777216,"compressedBytes":13926163,"sha256":"826c5970dc67d1b7f3a0358675ff2bedb9519e60cbe1867a16fdcee30bcd75d2"},{"path":"payload/chapter-content.pck-16-2a8995dfcfb0fca1.gz","rawBytes":16777216,"compressedBytes":16775789,"sha256":"2a8995dfcfb0fca1f9ba3dc064f1b6b6c8d4e40e147d7b7ef25933bcf3de6034"},{"path":"payload/chapter-content.pck-17-f248618416266c1c.gz","rawBytes":16777216,"compressedBytes":16777739,"sha256":"f248618416266c1c2954f5f04569ec0a54db88dce6f01baf84b64c8710bb47d5"},{"path":"payload/chapter-content.pck-18-7997e2eead9d778a.gz","rawBytes":16777216,"compressedBytes":16776202,"sha256":"7997e2eead9d778a93a5b42bbac118c471e0511e12ff4897483cd1c1c0400339"},{"path":"payload/chapter-content.pck-19-6abcafe5b8c9b08e.gz","rawBytes":16777216,"compressedBytes":16769446,"sha256":"6abcafe5b8c9b08e0a03a850cdcdac40ff4dd564bd46722931935407d5f0b54f"},{"path":"payload/chapter-content.pck-20-c3bcf13f37075958.gz","rawBytes":16777216,"compressedBytes":16775920,"sha256":"c3bcf13f370759586be8f22fe21614a2db4267c1708b974d015381221d5e947d"},{"path":"payload/chapter-content.pck-21-e8315223872d7e4f.gz","rawBytes":16777216,"compressedBytes":8031656,"sha256":"e8315223872d7e4f9caaebbb7799c5f98440f454addb2161fe0ed81a1bcc8205"},{"path":"payload/chapter-content.pck-22-f1199151c38b5f19.gz","rawBytes":16777216,"compressedBytes":967582,"sha256":"f1199151c38b5f1949c04da38f0b674f7fba7f00db1e61b0b670dc2ee168e331"},{"path":"payload/chapter-content.pck-23-bcc0537d7d89e951.gz","rawBytes":16777216,"compressedBytes":6413120,"sha256":"bcc0537d7d89e951225c0881001cdae4bbf42f5d865b67979e768498a829cb65"},{"path":"payload/chapter-content.pck-24-4bb2cccea12b0697.gz","rawBytes":16777216,"compressedBytes":16729878,"sha256":"4bb2cccea12b0697d81914a0a7cbcd47bf5784e258737ff64aff6ee9d4b0a696"},{"path":"payload/chapter-content.pck-25-9b9ba373fefd0b0f.gz","rawBytes":16777216,"compressedBytes":16782354,"sha256":"9b9ba373fefd0b0f33d51fbff53b1dd801fc2f1cbf80c08db3d0501b547997e6"},{"path":"payload/chapter-content.pck-26-7d2c9a9f17177566.gz","rawBytes":16777216,"compressedBytes":16782354,"sha256":"7d2c9a9f1717756675e6deaa21d8d605f1acaee320b91138547e64ad72aff90e"},{"path":"payload/chapter-content.pck-27-fcf61465652fcabc.gz","rawBytes":16777216,"compressedBytes":16782354,"sha256":"fcf61465652fcabcb1acc7d380c60ba9ba525b67bacd6c204b539443d1f4798c"},{"path":"payload/chapter-content.pck-28-bca66592ae7f7517.gz","rawBytes":16777216,"compressedBytes":16782354,"sha256":"bca66592ae7f751758452e32678fafb2d7751fe1d01366889b64dd57d20b27e9"},{"path":"payload/chapter-content.pck-29-b9d5fe692b3f1f89.gz","rawBytes":16777216,"compressedBytes":16782354,"sha256":"b9d5fe692b3f1f895a434b1c0e34160a4a2830e541a9381ee1af924e6a3a39da"},{"path":"payload/chapter-content.pck-30-819532922b75186d.gz","rawBytes":16777216,"compressedBytes":16769080,"sha256":"819532922b75186d74aaf602079bc8015d53e1d18146c472728918e7db09027f"},{"path":"payload/chapter-content.pck-31-1218ad4eb4a18048.gz","rawBytes":16777216,"compressedBytes":16782231,"sha256":"1218ad4eb4a180480d2d889222a7c796bc3155954642be37515aafcc3d289f32"},{"path":"payload/chapter-content.pck-32-dc1b8687bf001ce0.gz","rawBytes":16777216,"compressedBytes":16781267,"sha256":"dc1b8687bf001ce09f82f455ab5db3da89290a153b32364d265a49496f0b76b0"},{"path":"payload/chapter-content.pck-33-d7fa7f8479e265f7.gz","rawBytes":16777216,"compressedBytes":16781983,"sha256":"d7fa7f8479e265f746af36d808069f7b7d217de40f7f127c45296d8a6a6502c0"},{"path":"payload/chapter-content.pck-34-c8edec62cc388546.gz","rawBytes":16777216,"compressedBytes":16648895,"sha256":"c8edec62cc38854641f9b55bbadf90c373e05a1d0cbd0b9d34283cec594720ff"},{"path":"payload/chapter-content.pck-35-f84e29090ee1bb08.gz","rawBytes":16777216,"compressedBytes":16747447,"sha256":"f84e29090ee1bb085fcf028a1573b0d99bd38652df175a980c269540df14c2d1"},{"path":"payload/chapter-content.pck-36-62cf223b6c3763c9.gz","rawBytes":16777216,"compressedBytes":16782332,"sha256":"62cf223b6c3763c91f6d6382f3b4c45ce826736ae298fcf16f3d1a6ef256c45a"},{"path":"payload/chapter-content.pck-37-a838574188b00327.gz","rawBytes":16777216,"compressedBytes":16782332,"sha256":"a838574188b00327f139eb398e6a68840181dc8be2fff73538caf23d9d55db5d"},{"path":"payload/chapter-content.pck-38-a5e5803baec387e2.gz","rawBytes":16777216,"compressedBytes":16782346,"sha256":"a5e5803baec387e201770d2d786317be654e13c4d3d3c8f7f99a80164ed1b22f"},{"path":"payload/chapter-content.pck-39-fe1d6fe3d69aa4ec.gz","rawBytes":16777216,"compressedBytes":16782354,"sha256":"fe1d6fe3d69aa4ecf78ea27d370284fe0a7157f3bfc327e1a792a29a81ce712f"},{"path":"payload/chapter-content.pck-40-441eafa63409c095.gz","rawBytes":16777216,"compressedBytes":16760194,"sha256":"441eafa63409c0956febd310dce9337d844278b083bcb3fe9a9eaf607c75f04a"},{"path":"payload/chapter-content.pck-41-aa16f05c910caa2a.gz","rawBytes":16777216,"compressedBytes":16781757,"sha256":"aa16f05c910caa2a23deab5b5daa13ae6738b68d562efc574a74b6cc045f2456"},{"path":"payload/chapter-content.pck-42-3398b51f3e57070a.gz","rawBytes":16777216,"compressedBytes":16782265,"sha256":"3398b51f3e57070af336363537f203a18d2a4debdf7ed0bdf33f676ed5edc0dd"},{"path":"payload/chapter-content.pck-43-cb6b2fb45088e21c.gz","rawBytes":16777216,"compressedBytes":16782278,"sha256":"cb6b2fb45088e21c22714b7e4d8165eac6c3f7cde83faec570ce04a4fcf577b9"},{"path":"payload/chapter-content.pck-44-959927b0a02fe989.gz","rawBytes":16777216,"compressedBytes":16782136,"sha256":"959927b0a02fe98997a3196aa4a44a76dfbcbd5091d274be2716ad60569eeb8c"},{"path":"payload/chapter-content.pck-45-fd20f4a4cc0c05f5.gz","rawBytes":16777216,"compressedBytes":16782330,"sha256":"fd20f4a4cc0c05f5a4173f090dd781bede8741a7477477660b3f07c66612c567"},{"path":"payload/chapter-content.pck-46-e26153f18109cae6.gz","rawBytes":16777216,"compressedBytes":16782279,"sha256":"e26153f18109cae6afa8604a0317ebda1099fc71caf6901a45e12d2c89c3a2b1"},{"path":"payload/chapter-content.pck-47-753f9279e28cc35d.gz","rawBytes":16777216,"compressedBytes":16782286,"sha256":"753f9279e28cc35d6be178b4e400e37f0af930c2cd92079dd6d7ffc09053aafa"},{"path":"payload/chapter-content.pck-48-62db0de2ef1a2d63.gz","rawBytes":16777216,"compressedBytes":16782319,"sha256":"62db0de2ef1a2d63cd5a70f54d803eee47cc0228fb3cbc0e85e9438dc64def73"},{"path":"payload/chapter-content.pck-49-f9ab16636c335ee3.gz","rawBytes":16777216,"compressedBytes":16782274,"sha256":"f9ab16636c335ee3abce4f2f768a569d503b1c694a1d5c0b6332b2363999f32e"},{"path":"payload/chapter-content.pck-50-434be0917d4d0317.gz","rawBytes":16777216,"compressedBytes":16781163,"sha256":"434be0917d4d0317b15df6d1a8acc5df573d7b0258f8193aebe4c9cbc326d6a1"},{"path":"payload/chapter-content.pck-51-23f5b5a0bb4a4422.gz","rawBytes":16777216,"compressedBytes":16578476,"sha256":"23f5b5a0bb4a44225efb146673dfd0bd26130df19aa442a1a46fedb2db4c7ebb"},{"path":"payload/chapter-content.pck-52-9775241828fd6313.gz","rawBytes":16777216,"compressedBytes":16711564,"sha256":"9775241828fd63137d0bb949d3333a7b3072e8872fbc73002cf9cc70c34325de"},{"path":"payload/chapter-content.pck-53-1f9c4917a4950312.gz","rawBytes":16777216,"compressedBytes":2445414,"sha256":"1f9c4917a4950312d2430a042bbc795dcc89e4b6e8106d02b7945b7ea1ee3b2b"},{"path":"payload/chapter-content.pck-54-8d756dff7d58e946.gz","rawBytes":16777216,"compressedBytes":5992769,"sha256":"8d756dff7d58e9460f44c437fca8af7985fbcbbf50940ca29dce84a506d67008"},{"path":"payload/chapter-content.pck-55-0d8064aa56b6c521.gz","rawBytes":8546524,"compressedBytes":8126816,"sha256":"0d8064aa56b6c521ccfe91da034b66135b24bac9f80278a0165c4bbffc5a9fb0"}],"chapter":{"sample_resources":["res://game/art/variants/refonte/neon_dragon/neon-dragon.png"],"stage":"bar"}},"chapter-street.pck":{"bytes":509920916,"type":"application/octet-stream","sha256":"d79c3762f254650f58af1f7936ba214cffe300fbcbfb1422b74052b8042690ed","startup":false,"parts":[{"path":"payload/chapter-street.pck-00-c97fc9c1794dcbf7.gz","rawBytes":16777216,"compressedBytes":16695792,"sha256":"c97fc9c1794dcbf742cbda5f8af9decf2da943232b8bd607bba96b2e0ad6098c"},{"path":"payload/chapter-street.pck-01-8f9991e78fb756cd.gz","rawBytes":16777216,"compressedBytes":16663129,"sha256":"8f9991e78fb756cd15c282525585c5b970fee95780638393ea169b2842ebe59c"},{"path":"payload/chapter-street.pck-02-b4dc47ffef070c50.gz","rawBytes":16777216,"compressedBytes":16470388,"sha256":"b4dc47ffef070c50737b0b9c364002e3b550618b6bc1a73a3483f539b944f276"},{"path":"payload/chapter-street.pck-03-dfb8d3c46040e767.gz","rawBytes":16777216,"compressedBytes":16734467,"sha256":"dfb8d3c46040e7676a354c685f2bbcfd45b337cad32fb8a7d97d62951a03fd6a"},{"path":"payload/chapter-street.pck-04-97140c230b6114b2.gz","rawBytes":16777216,"compressedBytes":16688531,"sha256":"97140c230b6114b294e783d21da095a86bd1a0ef500184801ab0afb998c91a03"},{"path":"payload/chapter-street.pck-05-41481bed57e73176.gz","rawBytes":16777216,"compressedBytes":16737904,"sha256":"41481bed57e73176f95ec00b7e557e2c1dd0121a088e3c86305926c96a9e66b3"},{"path":"payload/chapter-street.pck-06-b31a8e1c23f3dbe5.gz","rawBytes":16777216,"compressedBytes":16782244,"sha256":"b31a8e1c23f3dbe534d56e33362242477a36557c25c7b78492291fdeffb87164"},{"path":"payload/chapter-street.pck-07-c3e2cc8e079113d7.gz","rawBytes":16777216,"compressedBytes":16782216,"sha256":"c3e2cc8e079113d7ed9d8bd600c3b8af044d19dd6e31756c76f261e624695708"},{"path":"payload/chapter-street.pck-08-e5ef361eaa3c43ee.gz","rawBytes":16777216,"compressedBytes":16782354,"sha256":"e5ef361eaa3c43ee2483614db9d22fff964846e724cf79ddd1c1edaf07f6c3de"},{"path":"payload/chapter-street.pck-09-3c227fec050b2a1e.gz","rawBytes":16777216,"compressedBytes":16782354,"sha256":"3c227fec050b2a1ebd252aab083b728b53e3a4651554a694672b7b4cf6bcd9c8"},{"path":"payload/chapter-street.pck-10-7195727bb0c0f0da.gz","rawBytes":16777216,"compressedBytes":16782209,"sha256":"7195727bb0c0f0dad59ff66d4f77e909c12f826a34831a443e2d4853e329d184"},{"path":"payload/chapter-street.pck-11-a81ed1ca9a0c7db4.gz","rawBytes":16777216,"compressedBytes":16782255,"sha256":"a81ed1ca9a0c7db40a6f51e0a8009b293c397e3f4355bbac418b2935b54ab0a0"},{"path":"payload/chapter-street.pck-12-5a50d7856a271598.gz","rawBytes":16777216,"compressedBytes":16782331,"sha256":"5a50d7856a2715982f6e26e4b71362ff4be040592b3181f160cde7ce19002c1c"},{"path":"payload/chapter-street.pck-13-2b11e1755cecc714.gz","rawBytes":16777216,"compressedBytes":16782213,"sha256":"2b11e1755cecc714e65faa668fb244eafec9d2ee919f94394ae74acaaf761484"},{"path":"payload/chapter-street.pck-14-02a972e998bd48a4.gz","rawBytes":16777216,"compressedBytes":16782267,"sha256":"02a972e998bd48a49171d49f3afb953a6775b31b4b4bf3209d6be86a7e36030b"},{"path":"payload/chapter-street.pck-15-802d4cd820bfad73.gz","rawBytes":16777216,"compressedBytes":16781255,"sha256":"802d4cd820bfad7313f3514cc5b0f3aac09409e0700df3a3c27800939a2998af"},{"path":"payload/chapter-street.pck-16-5c218a3bd23a46f1.gz","rawBytes":16777216,"compressedBytes":16781912,"sha256":"5c218a3bd23a46f13cbb19e6c6349a5d9a56e7539aa974ed9ab58f34f2382655"},{"path":"payload/chapter-street.pck-17-e8df299c09c6a02e.gz","rawBytes":16777216,"compressedBytes":16781756,"sha256":"e8df299c09c6a02ef61e9348a62918be603bb8138b22bec41880c226af787a2d"},{"path":"payload/chapter-street.pck-18-bf59e3302c87b091.gz","rawBytes":16777216,"compressedBytes":16481254,"sha256":"bf59e3302c87b091670853a92a5c85158f5d4f6d38850cac36626d857cab585a"},{"path":"payload/chapter-street.pck-19-9016722528a5d22a.gz","rawBytes":16777216,"compressedBytes":16692681,"sha256":"9016722528a5d22aee66ff6604266e2b87929639eb5de818b6280aa1296ef87a"},{"path":"payload/chapter-street.pck-20-e461b8495fcf2d40.gz","rawBytes":16777216,"compressedBytes":16755451,"sha256":"e461b8495fcf2d40a176c4e53f3caab518381052a932e94d445bfc5720c2efb1"},{"path":"payload/chapter-street.pck-21-bfe5afeb5dd803cc.gz","rawBytes":16777216,"compressedBytes":16737016,"sha256":"bfe5afeb5dd803cc9aa040b7ff2fc2c2080f1ee530dc0ea74444adcb6e06c17f"},{"path":"payload/chapter-street.pck-22-91eb343855c44813.gz","rawBytes":16777216,"compressedBytes":16746183,"sha256":"91eb343855c44813710372d2bd79ed3ce3d24d6e62490da613570b0f861aab5a"},{"path":"payload/chapter-street.pck-23-ae62a92e18229db6.gz","rawBytes":16777216,"compressedBytes":12523622,"sha256":"ae62a92e18229db649cc77c8f8868a0aa9df3e2cc9d18a6fa53add28aaf76b49"},{"path":"payload/chapter-street.pck-24-695b1cbf5b5a1e31.gz","rawBytes":16777216,"compressedBytes":2345700,"sha256":"695b1cbf5b5a1e315f99d2aa7f8efd37fcea38e020d7946ae3abcd4b5cdbb423"},{"path":"payload/chapter-street.pck-25-b6df62722983cfc7.gz","rawBytes":16777216,"compressedBytes":1999179,"sha256":"b6df62722983cfc713976ef568d651940953258dfa9e24c08adba10f732612a5"},{"path":"payload/chapter-street.pck-26-44ec48a2aaab76f4.gz","rawBytes":16777216,"compressedBytes":2279249,"sha256":"44ec48a2aaab76f4be748843d45003af8ff6c9adf1d3053fe2040ab416031feb"},{"path":"payload/chapter-street.pck-27-58182219f4d93587.gz","rawBytes":16777216,"compressedBytes":15353861,"sha256":"58182219f4d93587f6d1205e0042228e402e50b2051873bed4cebf4446f672d9"},{"path":"payload/chapter-street.pck-28-7cabe47eb1289d22.gz","rawBytes":16777216,"compressedBytes":16738310,"sha256":"7cabe47eb1289d220ba198f43a3cef65a5c69dabb41d1dc3832f2d9d25b86dad"},{"path":"payload/chapter-street.pck-29-f6585a3aed6f57f1.gz","rawBytes":16777216,"compressedBytes":16742416,"sha256":"f6585a3aed6f57f1922c872ecedc0d7bd531ffdf2e397c7778ff02c1bb55e1f2"},{"path":"payload/chapter-street.pck-30-3e84cd027349b59e.gz","rawBytes":6604436,"compressedBytes":6552010,"sha256":"3e84cd027349b59e3efe2d669705d2c9e8f0451991b6c51c2f0bb6aff8250823"}],"chapter":{"sample_resources":["res://game/art/variants/scenes/main_street/main_street_main_1_hd.webp"],"stage":"street"}},"chapter-alley.pck":{"bytes":318412616,"type":"application/octet-stream","sha256":"fbd34e42c31b531301f91dbbbc04ba1ad8bee98783b4ed7f7e82d753b7ef02d6","startup":false,"parts":[{"path":"payload/chapter-alley.pck-00-40d730ac7f370513.gz","rawBytes":16777216,"compressedBytes":16707470,"sha256":"40d730ac7f370513afb361e261be09967433c511c0eb1186c0148511bd7aaf0f"},{"path":"payload/chapter-alley.pck-01-cbe932509437ebc5.gz","rawBytes":16777216,"compressedBytes":16727186,"sha256":"cbe932509437ebc50b2e9bdf740232d2092f78bb9972ee197055ac3c3974142f"},{"path":"payload/chapter-alley.pck-02-5576dfe0dd2c3ab0.gz","rawBytes":16777216,"compressedBytes":16702286,"sha256":"5576dfe0dd2c3ab0a8dc272357aafd0508ef6859d72ad7efe13f0828d8e47f67"},{"path":"payload/chapter-alley.pck-03-d43a5a878bf01f85.gz","rawBytes":16777216,"compressedBytes":16729429,"sha256":"d43a5a878bf01f85cdaa88fae19d515f9c5f112edd961b3ee0214c70b256cd9d"},{"path":"payload/chapter-alley.pck-04-42b8cdd1ac979771.gz","rawBytes":16777216,"compressedBytes":16730344,"sha256":"42b8cdd1ac97977179a5a45a0a925cc2bb47cb434a01cf962c92597b69a24838"},{"path":"payload/chapter-alley.pck-05-3547f0e169060df3.gz","rawBytes":16777216,"compressedBytes":16717938,"sha256":"3547f0e169060df3ce6329d11aaba3b2cec80a1d7938ad81f91dd0d0d4788b34"},{"path":"payload/chapter-alley.pck-06-c5d3f101a7200396.gz","rawBytes":16777216,"compressedBytes":16727596,"sha256":"c5d3f101a720039616a7f3a9ef53ac14ebdd2287457d02d23aa6d83f627671a0"},{"path":"payload/chapter-alley.pck-07-11a3df30313700d0.gz","rawBytes":16777216,"compressedBytes":16720669,"sha256":"11a3df30313700d0ef2e8df1a2b8ecf00090d5f790881a5b2dfcf6ced41bd615"},{"path":"payload/chapter-alley.pck-08-6b0ccc5961ccbb87.gz","rawBytes":16777216,"compressedBytes":16717285,"sha256":"6b0ccc5961ccbb872bf9871b4db7028727d30f7fa190fa62e38cb5c0211777fd"},{"path":"payload/chapter-alley.pck-09-4f4bf776f879b5a3.gz","rawBytes":16777216,"compressedBytes":16699440,"sha256":"4f4bf776f879b5a353c814aec1ca917893c920eec693fb915ff5ed5ef9c24185"},{"path":"payload/chapter-alley.pck-10-2baa8feb6c3e2134.gz","rawBytes":16777216,"compressedBytes":16587359,"sha256":"2baa8feb6c3e213476c88cb5b1592b09f0cd948e526b901e35fb24ab72996c11"},{"path":"payload/chapter-alley.pck-11-e7ac8f0f8a65113c.gz","rawBytes":16777216,"compressedBytes":16731199,"sha256":"e7ac8f0f8a65113c304a210b5934f17438253ff99c47fc6c344ced9fb17e7c01"},{"path":"payload/chapter-alley.pck-12-903720bbbb573b32.gz","rawBytes":16777216,"compressedBytes":16708928,"sha256":"903720bbbb573b32b8d3d70071353ee9dcbdc1a2d28da78157f2a8a59aca82ea"},{"path":"payload/chapter-alley.pck-13-a0057e7a8dc832ec.gz","rawBytes":16777216,"compressedBytes":16716033,"sha256":"a0057e7a8dc832ec547f9e00dccc43d8e646982970ca6291ca7d262728cae0fd"},{"path":"payload/chapter-alley.pck-14-515cf8d299ec14d9.gz","rawBytes":16777216,"compressedBytes":16721155,"sha256":"515cf8d299ec14d948e9310dbf97cdd295450498375a87f97df43a184f78a344"},{"path":"payload/chapter-alley.pck-15-33347c2392b55c96.gz","rawBytes":16777216,"compressedBytes":16718363,"sha256":"33347c2392b55c96d4fd49820ca0d718b3fa0fe14df6dea2ffc1b9f98451a160"},{"path":"payload/chapter-alley.pck-16-c07bd0e1c85f8572.gz","rawBytes":16777216,"compressedBytes":16729260,"sha256":"c07bd0e1c85f8572ec995d88e5d09216a0e435a7f736607554f4b8f348ed4a99"},{"path":"payload/chapter-alley.pck-17-16559761c653318c.gz","rawBytes":16777216,"compressedBytes":16715261,"sha256":"16559761c653318cff05029ef42560664b4640a859d2d4ce25ed736399d9f1a3"},{"path":"payload/chapter-alley.pck-18-d0580bd759d6ba8b.gz","rawBytes":16422728,"compressedBytes":16367736,"sha256":"d0580bd759d6ba8b294d158eebf0c3f2f8561e289c886fe949d9b8190fdaf1c7"}],"chapter":{"sample_resources":["res://game/art/variants/scenes/main_alley/alley.main_hd.webp"],"stage":"alley"}},"chapter-roboshack.pck":{"bytes":163264300,"type":"application/octet-stream","sha256":"190ec0121f65098a0bede9a4132d6350fb395154ef8fb88403af5ccc207e50a3","startup":false,"parts":[{"path":"payload/chapter-roboshack.pck-00-eb062330a9327191.gz","rawBytes":16777216,"compressedBytes":16695471,"sha256":"eb062330a932719193ec2de008477406ae2493a02c1abf721e8346aac52a1ebd"},{"path":"payload/chapter-roboshack.pck-01-906ff132b53556cf.gz","rawBytes":16777216,"compressedBytes":16717913,"sha256":"906ff132b53556cff9c89c22934d671bc46df20cd6ab89ce9b8eccfb6597bef3"},{"path":"payload/chapter-roboshack.pck-02-1dcb0e5af553dfe6.gz","rawBytes":16777216,"compressedBytes":16730880,"sha256":"1dcb0e5af553dfe664159fb8a4b92233fd82240f6578e452eda5daf2bc77171d"},{"path":"payload/chapter-roboshack.pck-03-d803d92227429d09.gz","rawBytes":16777216,"compressedBytes":16718714,"sha256":"d803d92227429d094d08688926287091d5dbf91641624a59166aa1c94c700bb4"},{"path":"payload/chapter-roboshack.pck-04-fe305b729eeb8e31.gz","rawBytes":16777216,"compressedBytes":16647861,"sha256":"fe305b729eeb8e311245e9d3d1e53446cca7c1579d64c72daaf50b84c0649ea1"},{"path":"payload/chapter-roboshack.pck-05-133ac14865f55631.gz","rawBytes":16777216,"compressedBytes":16681247,"sha256":"133ac14865f55631add671883904ffacdec6a9d47cc93e0fe715ab30f1bd5df4"},{"path":"payload/chapter-roboshack.pck-06-19eae9887e7c281a.gz","rawBytes":16777216,"compressedBytes":16782354,"sha256":"19eae9887e7c281a6c42f918a426d6ae831b23ce4eb636fcf2817c095659c404"},{"path":"payload/chapter-roboshack.pck-07-39144190bdfb16fc.gz","rawBytes":16777216,"compressedBytes":16705868,"sha256":"39144190bdfb16fc591bf0687f68411e557b717b3f82fb3df3cd08e5c386955d"},{"path":"payload/chapter-roboshack.pck-08-2467ff18aa2f63dd.gz","rawBytes":16777216,"compressedBytes":16695337,"sha256":"2467ff18aa2f63ddec6df4e7cf11f7b182c564bd393dd00cd9a1276e4af4b03f"},{"path":"payload/chapter-roboshack.pck-09-11fe70786cb86765.gz","rawBytes":12269356,"compressedBytes":12212435,"sha256":"11fe70786cb86765c84009bfdb6086e842238426f6218a6a3efe27fd846fc44d"}],"chapter":{"sample_resources":["res://game/art/variants/scenes/main_roboshack/roboshack_main_hd.webp"],"stage":"roboshack"}},"chapter-sperm_bank.pck":{"bytes":6391980,"type":"application/octet-stream","sha256":"0b64df41e1921e8d76cb925fe272386ed1923db924f12d41c21f8cd5c970c2a5","startup":false,"parts":[{"path":"payload/chapter-sperm_bank.pck-00-c1bc525449be6e28.gz","rawBytes":6391980,"compressedBytes":6251206,"sha256":"c1bc525449be6e283929b029648ff63485ff3c81eb724548a5e6c05dc3181da8"}],"chapter":{"sample_resources":["res://game/art/variants/scenes/main_sperm_bank/sperm_bank_main_hd.webp"],"stage":"sperm_bank"}},"chapter-staff_room.pck":{"bytes":33401240,"type":"application/octet-stream","sha256":"27f8276d114545ebfa0ed8f90625de822ee775a65c269364e80f91c0a733e91b","startup":false,"parts":[{"path":"payload/chapter-staff_room.pck-00-de7bb007435309a5.gz","rawBytes":16777216,"compressedBytes":6222898,"sha256":"de7bb007435309a54e61787627da595096f692c898ce7c0ed1b865595d3ed44a"},{"path":"payload/chapter-staff_room.pck-01-3301a12bf6ce6891.gz","rawBytes":16624024,"compressedBytes":2189268,"sha256":"3301a12bf6ce6891138782fc0e4b29124ad72c8a235966e3938d2d50898cbbd8"}],"chapter":{"sample_resources":["res://game/art/sprites/props/ch01/staff_room/conveyor.png"],"stage":"staff_room"}}});

window.MergeWatchMixer = function watchGameMixer(ctx) {
    if (!window.matchMedia?.("(pointer: coarse)")?.matches) return;
    let pageHidden = false, owned = false, pending = false;
    function update() {
        if (ctx.state === "closed") {
            document.removeEventListener("visibilitychange", update);
            window.removeEventListener("pagehide", hide);
            window.removeEventListener("pageshow", show);
            ctx.removeEventListener("statechange", update);
            return;
        }
        if (pending) return;
        const hidden = pageHidden || document.hidden;
        if (hidden ? ctx.state !== "running" : !owned) return;
        if (!hidden && ctx.state === "running") { owned = false; return; }
        if (!hidden && ctx.state !== "suspended") return;
        pending = true;
        const failed = () => { pending = false; owned = false; };
        try {
            (hidden ? ctx.suspend() : ctx.resume()).then(() => {
                pending = false;
                owned = hidden;
                // A second transition may have arrived before the promise.
                if (hidden !== (pageHidden || document.hidden)) update();
            }, failed);
        } catch { failed(); }
    }
    function hide() { pageHidden = true; update(); }
    function show() { pageHidden = false; update(); }
    document.addEventListener("visibilitychange", update);
    window.addEventListener("pagehide", hide);
    window.addEventListener("pageshow", show);
    ctx.addEventListener("statechange", update);
    update();
};

// Touch Web music. Reuse the compressed packets already inside the verified
// Godot pack. The browser decodes once and loops on the audio rendering thread.
(function installMergeMusic() {
    "use strict";
    if (!window.location || !window.URLSearchParams || !(window.AudioContext || window.webkitAudioContext)) return;
    const modes = new URLSearchParams(window.location.search).getAll("merge_music");
    const touch = window.matchMedia?.("(pointer: coarse)")?.matches;
    if (modes.length ? modes.length !== 1 || modes[0] !== "sample" : !touch) return;
    if (!document.createElement("audio").canPlayType('audio/ogg; codecs="vorbis"')) return;

    // Ogg pages use a non-reflected CRC-32 with an initial value of zero.
    const table = new Uint32Array(256);
    for (let i = 0; i < 256; ++i) {
        let crc = i << 24;
        for (let bit = 0; bit < 8; ++bit)
            crc = (crc << 1) ^ (crc < 0 ? 0x04c11db7 : 0);
        table[i] = crc;
    }

    // These short Vorbis tracks have no continued packets or 64-bit granules.
    // Reject other layouts and let Godot play the original resource instead.
    function ogg(descriptors, encoded) {
        if (encoded.length > 2 * 1024 * 1024 || descriptors.length > 65536) throw new Error("track size");
        const pages = JSON.parse(descriptors);
        if (pages.length < 3 || pages.length > 1024) throw new Error("page count");
        const raw = atob(encoded);
        const data = new Uint8Array(raw.length + pages.length * (27 + 255));
        const view = new DataView(data.buffer);
        let offset = 0, read = 0, previous = 0;
        for (let page = 0; page < pages.length; ++page) {
            const [granule, lengths] = pages[page];
            if (!Number.isInteger(granule) || granule < previous || granule > 0xffffffff)
                throw new Error("granule");
            previous = granule;
            const start = offset;
            view.setUint32(start, 0x4f676753); // OggS
            data[start + 5] = page === 0 ? 2 : (page + 1 === pages.length ? 4 : 0);
            view.setUint32(start + 6, granule, true);
            view.setUint32(start + 14, 1, true);
            view.setUint32(start + 18, page, true);
            offset += 27;
            let size = 0;
            for (let length of lengths) {
                if (!Number.isInteger(length) || length < 0 || length > 65024) throw new Error("packet");
                size += length;
                while (length >= 255) { data[offset++] = 255; length -= 255; }
                data[offset++] = length;
            }
            const count = offset - start - 27;
            if (!count || count > 255 || read + size > raw.length) throw new Error("lacing");
            data[start + 26] = count;
            for (let i = 0; i < size; ++i) data[offset++] = raw.charCodeAt(read++);
            let crc = 0;
            for (let i = start; i < offset; ++i)
                crc = (crc << 8) ^ table[(crc >>> 24) ^ data[i]];
            view.setUint32(start + 22, crc >>> 0, true);
        }
        if (read !== raw.length) throw new Error("trailing bytes");
        return data.buffer.slice(0, offset);
    }

    const themes = new Map();
    let context = null, output = null, serial = 0, allocations = 0, failed = false;

    // One ceiling after both crossfading tracks. Leave room for the Godot
    // Master (-4.5 dB) and the brief, independently played wake ambience.
    function musicOutput(ctx) {
        const node = ctx.createWaveShaper();
        const curve = new Float32Array(4097);
        for (let i = 0; i < curve.length; ++i) {
            const x = i / 2048 - 1;
            const d = Math.abs(x) - 0.21;
            curve[i] = d <= 0 ? x : Math.sign(x) * (0.21 + 0.08 * Math.tanh(d / 0.08));
        }
        node.curve = curve;
        node.connect(ctx.destination);
        return node;
    }

    function stop(track) {
        if (!track.source) return;
        track.offset = (track.offset + context.currentTime - track.started) % track.duration;
        track.source.stop();
        track.source.disconnect();
        track.source = null;
    }

    function release(id) {
        const track = themes.get(id);
        if (!track) return;
        themes.delete(id);
        stop(track);
        track.gain.disconnect();
        // A cancelled decode counts against the budget until its promise settles.
        if (track.buffer) --allocations;
        track.buffer = null;
    }

    function fail() {
        failed = true;
        for (const id of themes.keys()) release(id);
        output?.disconnect();
        if (context && context.state !== "closed") context.close().catch(() => {});
    }

    function sync(track) {
        if (track.paused || document.hidden) {
            stop(track);
        } else if (track.buffer && !track.source && context.state === "running") {
            const source = context.createBufferSource();
            source.buffer = track.buffer;
            source.loop = true;
            source.loopEnd = track.duration;
            source.connect(track.gain);
            track.started = context.currentTime;
            source.start(0, track.offset);
            track.source = source;
        }
    }

    function syncAll() {
        if (context?.state === "closed") return fail();
        for (const track of themes.values()) {
            try { sync(track); }
            catch { release(track.id); }
        }
    }

    function getContext() {
        if (!context) {
            const Context = window.AudioContext || window.webkitAudioContext;
            context = new Context({ latencyHint: "playback" });
            window.MergeWatchMixer?.(context);
            output = musicOutput(context);
            context.addEventListener("statechange", syncAll);
        }
        return context;
    }

    function activate() {
        if (failed || document.hidden) return;
        try {
            // Create and unlock synchronously inside the trusted gesture on iOS.
            const ctx = getContext();
            // One gesture may be rejected while the next touchend is trusted.
            // Keep the mixer fallback available and check the actual state.
            if (ctx.state !== "running") ctx.resume().then(syncAll, syncAll);
            else syncAll();
        } catch { fail(); }
    }

    function ready() {
        return !failed && !document.hidden && allocations < 2 && context?.state === "running";
    }

    function start(descriptors, encoded, seconds, paused) {
        // A suspended context can wait forever for a gesture. Keep this
        // particular theme on the Godot mixer until the next scene change.
        if (!ready() || !Number.isFinite(seconds) || seconds <= 0) return 0;
        try {
            const ctx = getContext();
            if (seconds * ctx.sampleRate > 1572864) return 0;
            const bytes = ogg(descriptors, encoded);
            const gain = ctx.createGain();
            gain.gain.value = 0;
            gain.connect(output);
            const id = ++serial;
            const track = { id, gain, paused, offset: 0, duration: seconds, source: null, buffer: null,
                progressAt: performance.now(), clock: ctx.currentTime, blockedAt: null };
            themes.set(id, track);
            ++allocations;
            // Start decoding after returning the handle, even on a synchronous
            // failure. update() signals Godot to fall back on the next frame.
            Promise.resolve().then(() => ctx.decodeAudioData(bytes)).then(buffer => {
                if (!themes.has(id)) { --allocations; return; }
                track.buffer = buffer;
                if (buffer.numberOfChannels !== 2 || buffer.length > 1572864 ||
                    Math.abs(buffer.duration - seconds) > 0.02) return release(id);
                track.duration = Math.min(seconds, buffer.duration);
                sync(track);
            }).catch(() => {
                if (!track.buffer) --allocations;
                release(id);
            });
            return id;
        } catch { return 0; }
    }

    function update(id, volume, paused) {
        const track = themes.get(id);
        if (!track) return false;
        try {
            const now = performance.now();
            if (paused || track.paused || document.hidden) {
                track.progressAt = now;
                track.blockedAt = null;
            } else {
                if (context.state !== "running" || !track.buffer) {
                    track.blockedAt ??= now;
                    if (now - track.blockedAt >= (track.buffer ? 1000 : 3000)) return false;
                } else track.blockedAt = null;
                if (context.currentTime !== track.clock) {
                    track.clock = context.currentTime;
                    track.progressAt = now;
                } else if (now - track.progressAt >= 1000) return false;
            }
            if (track.volume !== volume) {
                track.volume = volume;
                track.gain.gain.setTargetAtTime(volume, context.currentTime, 0.004);
            }
            track.paused = paused;
            sync(track);
            return true;
        } catch {
            release(id);
            return false;
        }
    }

    for (const event of ["pointerdown", "touchend", "keydown"])
        window.addEventListener(event, activate, { capture: true, passive: true });
    function restorePage() {
        if (!context || document.hidden) return;
        for (const track of themes.values()) {
            track.progressAt = performance.now();
            track.blockedAt = null;
        }
        if (window.MergeWatchMixer && touch) syncAll();
        else activate();
    }
    document.addEventListener("visibilitychange", () => {
        if (!context) return;
        if (document.hidden) syncAll();
        else restorePage();
    });
    window.addEventListener("pageshow", restorePage);
    function position(id) {
        const track = themes.get(id);
        if (!track) return 0;
        return track.source ? (track.offset + context.currentTime - track.started) % track.duration : track.offset;
    }
    Object.defineProperty(window, "MergeMusic", { value: Object.freeze({ ready, start, update, release, position }) });
})();
