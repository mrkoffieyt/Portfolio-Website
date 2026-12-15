(() => {
    function initVideoControls() {
        const video = document.getElementById("gameplay-video");
        const togglePlayBtn = document.getElementById("toggle-play-btn");
        const restartBtn = document.getElementById("restart-video-btn");
        const speedBtn = document.getElementById("speed-toggle-btn");

        if (!video) return;

        if (togglePlayBtn) {
            togglePlayBtn.addEventListener("click", () => {
                if (video.paused) {
                    video.play().catch(() => {});
                } else {
                    video.pause();
                }
            });
        }

        if (restartBtn) {
            restartBtn.addEventListener("click", () => {
                video.currentTime = 0;
                video.play().catch(() => {});
            });
        }

        if (speedBtn) {
            const speeds = [1, 1.25, 1.5];
            speedBtn.addEventListener("click", () => {
                const current = Number(speedBtn.dataset.speed || 1);
                const nextIndex = (speeds.indexOf(current) + 1) % speeds.length;
                const nextSpeed = speeds[nextIndex];
                video.playbackRate = nextSpeed;
                speedBtn.dataset.speed = String(nextSpeed);
                speedBtn.textContent = `Snelheid: ${nextSpeed}x`;
            });
        }
    }

    function initCoverModal() {
        const modal = document.getElementById("cover-modal");
        const openBtn = document.getElementById("open-cover-modal");
        const closeBtn = document.getElementById("close-cover-modal");

        if (!modal || !openBtn) return;

        function openModal() {
            modal.hidden = false;
            document.body.style.overflow = "hidden";
        }

        function closeModal() {
            modal.hidden = true;
            document.body.style.overflow = "";
        }

        openBtn.addEventListener("click", openModal);
        if (closeBtn) closeBtn.addEventListener("click", closeModal);

        modal.addEventListener("click", (event) => {
            if (event.target.hasAttribute("data-close-cover")) {
                closeModal();
            }
        });

        document.addEventListener("keydown", (event) => {
            if (!modal.hidden && event.key === "Escape") {
                closeModal();
            }
        });
    }

    document.addEventListener("DOMContentLoaded", () => {
        initVideoControls();
        initCoverModal();
    });
})();