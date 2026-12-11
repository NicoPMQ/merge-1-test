(function installVideo(clips) {
    "use strict";
    const PLAYBACK_TIMEOUT_MS = 12000;
    const HAVE_FUTURE_DATA = 3;
    // The STREAM mix on this Web export reaches output four cinema frames after submission.
    const WAKE_STREAM_PREROLL_MS = 1000 * 4 / 24;
    let current;
    let sequence = 0;
    let interacted = Boolean(navigator.userActivation?.hasBeenActive);

    function activateAudio() {
        interacted = true;
        if (current && !current.video.loop) {
            current.video.muted = false;
            if (current.needsGesture && !current.paused) {
                current.needsGesture = false;
                requestPlayback(current);
            }
        }
    }
    window.addEventListener("pointerdown", activateAudio, { passive: true, capture: true });
    window.addEventListener("keydown", activateAudio, { passive: true, capture: true });
    document.addEventListener("visibilitychange", () => {
        if (!current) return;
        if (document.hidden) clearDeadline(current);
        else armDeadline(current);
    });

    function clearDeadline(playback) {
        clearTimeout(playback.timeout);
        playback.timeout = null;
    }

    function armDeadline(playback) {
        if (current !== playback || playback.paused || playback.needsGesture || !playback.waiting || document.hidden || playback.timeout !== null) return;
        playback.timeout = setTimeout(() => {
            playback.timeout = null;
            if (!document.hidden && !playback.paused && playback.waiting) playback.fail();
        }, PLAYBACK_TIMEOUT_MS);
    }

    function waitForPlayback(playback) {
        if (current !== playback || playback.paused || playback.ended) return;
        playback.waiting = true;
        armDeadline(playback);
    }

    function markProgress(playback) {
        if (current !== playback || playback.paused || playback.ended) return;
        playback.waiting = false;
        clearDeadline(playback);
    }

    function waitForGesture(playback) {
        playback.needsGesture = true;
        clearDeadline(playback);
        playback.callback("gesture");
    }

    async function requestPlayback(playback) {
        if (playback.wake && !interacted && !navigator.userActivation?.hasBeenActive) {
            waitForGesture(playback);
            return;
        }
        if (playback.primeRemaining > 0) {
            if (playback.paused || playback.primeTimer !== null || playback.video.readyState < HAVE_FUTURE_DATA) return;
            const initial = !playback.primeStarted;
            playback.primeStarted = true;
            playback.primeAt = performance.now();
            playback.video.style.visibility = "visible";
            playback.callback(initial ? "prime" : "prime_resume");
            playback.primeTimer = setTimeout(() => {
                playback.primeTimer = null;
                playback.primeRemaining = 0;
                if (current === playback) playback.callback("prime_queued");
                if (current === playback && !playback.paused) requestPlayback(playback);
            }, playback.primeRemaining);
            return;
        }
        const request = ++playback.request;
        const video = playback.video;
        const isActiveRequest = () => current === playback && !playback.paused && request === playback.request;
        try {
            await video.play();
        } catch (error) {
            if (!isActiveRequest()) return;
            if (error.name !== "NotAllowedError" || video.muted) {
                playback.fail();
                return;
            }
            if (playback.wake) {
                waitForGesture(playback);
                return;
            }
            // A resumed clip can also lose audio autoplay permission. Keep this playhead.
            video.muted = true;
            try {
                await video.play();
            } catch {
                if (isActiveRequest()) playback.fail();
            }
        }
    }

    function dispose(playback) {
        if (current !== playback) return;
        current = undefined;
        clearDeadline(playback);
        clearTimeout(playback.primeTimer);
        playback.observer.disconnect();
        playback.canvas.removeEventListener("merge-canvas-layout", playback.resize);
        playback.video.pause();
        playback.video.removeAttribute("src");
        playback.video.load();
        playback.video.remove();
    }

    function play(id, loop, volume, callback) {
        const source = Object.hasOwn(clips, id) && clips[id];
        const canvas = document.getElementById("canvas");
        const video = document.createElement("video");
        if (!source || !canvas || !video.canPlayType("video/mp4") || !("ResizeObserver" in window)) return 0;
        if (current) dispose(current);
        video.loop = loop;
        const wake = id.startsWith("intro_new_game");
        video.muted = loop || (!wake && !interacted);
        video.volume = Math.max(0, Math.min(1, volume));
        video.playsInline = true;
        video.preload = "auto";
        video.setAttribute("aria-hidden", "true");
        Object.assign(video.style, { position: "fixed", objectFit: "contain", pointerEvents: "none", visibility: "hidden" });
        function resize() {
            const bounds = canvas.getBoundingClientRect();
            const width = Math.min(bounds.width, bounds.height * 16 / 9);
            const height = width * 9 / 16;
            Object.assign(video.style, {
                left: `${bounds.left + (bounds.width - width) / 2}px`, top: `${bounds.top + (bounds.height - height) / 2}px`,
                width: `${width}px`, height: `${height}px`,
            });
        }
        const observer = new ResizeObserver(resize);
        const playback = {
            wake, needsGesture: false, serial: ++sequence, observer, canvas, resize, video, callback, fail, timeout: null,
            paused: false, playing: false, waiting: false, ended: false, lastTime: 0, request: 0,
            primeRemaining: id.startsWith("intro_new_game") ? WAKE_STREAM_PREROLL_MS : 0,
            primeTimer: null, primeStarted: false, primeAt: 0,
        };
        function fail() {
            if (current !== playback || playback.ended) return;
            dispose(playback);
            callback("error");
        }
        current = playback;
        canvas.style.position = "relative";
        canvas.style.backgroundColor = "transparent";
        canvas.before(video);
        observer.observe(canvas);
        canvas.addEventListener("merge-canvas-layout", resize);
        resize();
        video.addEventListener("playing", () => {
            if (current !== playback || playback.paused || playback.ended) return;
            markProgress(playback);
            playback.lastTime = video.currentTime;
            if (playback.playing) return;
            playback.playing = true;
            video.style.visibility = "visible";
            callback("playing");
        });
        if (playback.primeRemaining > 0) {
            video.addEventListener("canplay", () => {
                if (current === playback && !playback.paused && playback.primeRemaining > 0) requestPlayback(playback);
            });
        }
        video.addEventListener("waiting", () => waitForPlayback(playback));
        video.addEventListener("stalled", () => {
            if (video.readyState < HAVE_FUTURE_DATA) waitForPlayback(playback);
        });
        video.addEventListener("timeupdate", () => {
            if (video.currentTime === playback.lastTime) return;
            playback.lastTime = video.currentTime;
            if (playback.playing && video.readyState >= HAVE_FUTURE_DATA) markProgress(playback);
        });
        video.addEventListener("error", fail, { once: true });
        video.addEventListener("ended", () => {
            if (current !== playback) return;
            playback.ended = true;
            clearDeadline(playback);
            callback("ended");
        }, { once: true });
        waitForPlayback(playback);
        video.src = new URL(source, document.baseURI).href;
        requestPlayback(playback);
        return playback.serial;
    }

    Object.defineProperty(window, "MergeWebVideo", { value: Object.freeze({
        play,
        activateWake: serial => {
            if (current?.serial === serial && current.needsGesture && !current.paused) activateAudio();
        },
        position: serial => current?.serial === serial && current.playing ? current.video.currentTime : -1,
        advancing: serial => Boolean(current?.serial === serial && current.playing && !current.paused
            && !current.waiting && !current.video.paused && !current.ended),
        stop: serial => { if (current?.serial === serial) dispose(current); },
        setPaused: (serial, paused) => {
            if (current?.serial !== serial || current.ended || current.paused === paused) return;
            const playback = current;
            playback.paused = paused;
            if (paused) {
                clearDeadline(playback);
                if (playback.primeTimer !== null) {
                    clearTimeout(playback.primeTimer);
                    playback.primeTimer = null;
                    playback.primeRemaining = Math.max(0, playback.primeRemaining - (performance.now() - playback.primeAt));
                }
                playback.video.pause();
            } else {
                waitForPlayback(playback);
                requestPlayback(playback);
            }
        },
        setVolume: (serial, volume) => {
            if (current?.serial === serial) current.video.volume = Math.max(0, Math.min(1, volume));
        },
    }) });
})({"logo_intro":"clips/logo_intro-449380dd672f0fcb.mp4","intro_new_game":"clips/intro_new_game-b358fcdd5483af47.mp4","premium_main_background_loop":"clips/premium_main_background_loop-db6ce31378b397cb.mp4","intro_new_game_en":"clips/intro_new_game_en-f10bb776e5009b9b.mp4"});
