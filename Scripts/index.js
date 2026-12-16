(() => {
    function syncRingAnimation() {
        try {
            const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            document.documentElement.style.setProperty("--ring-play-state", reduced ? "paused" : "running");
        } catch (_) {}
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", syncRingAnimation, { once: true });
    } else {
        syncRingAnimation();
    }
})();