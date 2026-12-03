(function installVideo(clips) {
    "use strict";
    const PLAYBACK_TIMEOUT_MS = 12000;
    const HAVE_FUTURE_DATA = 3;
    let current;
    let sequence = 0;
    let interacted = Boolean(navigator.userActivation?.hasBeenActive);

    function activateAudio(event) {
        if (!event.isTrusted || (navigator.userActivation && !navigator.userActivation.hasBeenActive)) return;
        interacted = true;
        if (current && !current.video.loop) current.video.muted = false;
    }
    window.addEventListener("pointerdown", event => {
        if (event.pointerType === "mouse") activateAudio(event);
    }, { passive: true, capture: true });
    window.addEventListener("touchend", activateAudio, { passive: true, capture: true });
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
        if (current !== playback || playback.paused || !playback.waiting || document.hidden || playback.timeout !== null) return;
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

    async function requestPlayback(playback) {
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
        playback.observer.disconnect();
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
        video.muted = loop || !interacted;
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
            serial: ++sequence, observer, video, callback, fail, timeout: null,
            paused: false, playing: false, waiting: false, ended: false, lastTime: 0, request: 0,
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
        stop: serial => { if (current?.serial === serial) dispose(current); },
        setPaused: (serial, paused) => {
            if (current?.serial !== serial || current.ended || current.paused === paused) return;
            const playback = current;
            playback.paused = paused;
            if (paused) {
                clearDeadline(playback);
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
})({"logo_intro":"clips/logo_intro-362accfb6d6155ec.mp4","intro_new_game":"clips/intro_new_game-305739a22050acad.mp4","premium_main_background_loop":"clips/premium_main_background_loop-358aca6736290eb6.mp4"});
