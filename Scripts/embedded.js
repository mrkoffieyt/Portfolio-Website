(() => {
    const SLIDES = [
        {
            src: "../Images/Embedded%20Prototype.jpg",
            title: "Het fysieke hardware prototype",
            alt: "Het fysieke hardware prototype van de Smart Bin"
        },
        {
            src: "../Images/Embedded.jpg",
            title: "Elektronisch schakelschema & bedrading",
            alt: "Elektronisch schakelschema en bedrading op de werktafel"
        }
    ];

    function initCopyCode() {
        const copyBtn = document.getElementById("copy-code-btn");
        const codeEl = document.getElementById("arduino-code");
        if (!copyBtn || !codeEl) return;

        copyBtn.addEventListener("click", async () => {
            const text = codeEl.textContent || "";
            try {
                await navigator.clipboard.writeText(text);
                const prevText = copyBtn.textContent;
                copyBtn.textContent = "Gekopieerd";
                setTimeout(() => {
                    copyBtn.textContent = prevText || "Kopieer code";
                }, 1800);
            } catch {
                copyBtn.textContent = "Kopiëren niet gelukt";
            }
        });
    }

    function initLightbox() {
        const lightbox = document.getElementById("image-lightbox");
        const lightboxImg = document.getElementById("lightbox-img");
        const lightboxTitle = document.getElementById("lightbox-title");
        const lightboxCounter = document.getElementById("lightbox-counter");
        const closeBtn = document.getElementById("lightbox-close");
        const prevBtn = document.getElementById("lightbox-prev");
        const nextBtn = document.getElementById("lightbox-next");
        const triggers = document.querySelectorAll(".embedded-card[data-index]");

        if (!lightbox || !lightboxImg) return;

        let activeIndex = 0;

        function renderSlide(index) {
            activeIndex = (index + SLIDES.length) % SLIDES.length;
            const slide = SLIDES[activeIndex];
            lightboxImg.src = slide.src;
            lightboxImg.alt = slide.alt;
            if (lightboxTitle) lightboxTitle.textContent = slide.title;
            if (lightboxCounter) lightboxCounter.textContent = `${activeIndex + 1} / ${SLIDES.length}`;
        }

        function openLightbox(index) {
            renderSlide(index);
            lightbox.hidden = false;
            document.body.style.overflow = "hidden";
        }

        function closeLightbox() {
            lightbox.hidden = true;
            document.body.style.overflow = "";
        }

        triggers.forEach((trigger) => {
            const openFromTrigger = () => openLightbox(Number(trigger.dataset.index || 0));
            trigger.addEventListener("click", openFromTrigger);
            trigger.addEventListener("keydown", (event) => {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    openFromTrigger();
                }
            });
        });

        if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
        if (prevBtn) prevBtn.addEventListener("click", () => renderSlide(activeIndex - 1));
        if (nextBtn) nextBtn.addEventListener("click", () => renderSlide(activeIndex + 1));

        lightbox.addEventListener("click", (event) => {
            if (event.target.hasAttribute("data-close-lightbox")) {
                closeLightbox();
            }
        });

        document.addEventListener("keydown", (event) => {
            if (lightbox.hidden) return;
            if (event.key === "Escape") closeLightbox();
            if (event.key === "ArrowLeft") renderSlide(activeIndex - 1);
            if (event.key === "ArrowRight") renderSlide(activeIndex + 1);
        });
    }

    document.addEventListener("DOMContentLoaded", () => {
        initCopyCode();
        initLightbox();
    });
})();