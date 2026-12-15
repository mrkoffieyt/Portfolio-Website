(() => {
    const SLIDES = [
        {
            src: "../Images/HomePage2.png",
            title: "Startpagina · Oss in vogelvlucht",
            alt: "Startscherm van Gemeente Oss versie 2"
        },
        {
            src: "../Images/DiscoverPage2.png",
            title: "Ontdek Oss · Erfgoed & natuur",
            alt: "Ontdek Oss pagina met Vorstengraf, Museum Jan Cunen en natuur"
        },
        {
            src: "../Images/LunchPage2.png",
            title: "Lunch & streekplekken",
            alt: "Lunchpagina met eetgelegenheden in Oss"
        },
        {
            src: "../Images/SportPage2.png",
            title: "Sport & beweging",
            alt: "Sportpagina met clubs en sportlocaties in Oss"
        },
        {
            src: "../Images/ICTPage2.png",
            title: "IT & digitale bedrijvigheid",
            alt: "ICT en technologiebedrijven in Oss"
        },
        {
            src: "../Images/SecretPage2.png",
            title: "Verborgen minigame",
            alt: "Verborgen minigame scherm in Gemeente Oss versie 2"
        }
    ];

    function initFilters() {
        const buttons = document.querySelectorAll(".filter-btn[data-filter]");
        const cards = document.querySelectorAll(".oss2-card[data-category]");
        if (!buttons.length || !cards.length) return;

        buttons.forEach((btn) => {
            btn.addEventListener("click", () => {
                const selected = btn.dataset.filter || "all";

                buttons.forEach((item) => {
                    item.classList.toggle("is-active", item === btn);
                });

                cards.forEach((card) => {
                    const match = selected === "all" || card.dataset.category === selected;
                    card.hidden = !match;
                });
            });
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
        const triggers = document.querySelectorAll(".oss2-card[data-index]");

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
        initFilters();
        initLightbox();
    });
})();