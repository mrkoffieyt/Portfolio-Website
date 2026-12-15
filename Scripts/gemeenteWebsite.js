(() => {
    const SLIDES = [
        {
            src: "../Images/HomePage.png",
            title: "Startpagina · Oss ontdekken",
            alt: "Startpagina van de website over gemeente Oss"
        },
        {
            src: "../Images/HistoryPage.png",
            title: "De geschiedenis van Oss",
            alt: "Geschiedenispagina over Oss"
        },
        {
            src: "../Images/LunchPage.png",
            title: "Lunchen in Oss",
            alt: "Pagina met lunchlocaties in Oss"
        },
        {
            src: "../Images/SportPage.png",
            title: "Sporten in Oss",
            alt: "Pagina met sportmogelijkheden in Oss"
        },
        {
            src: "../Images/ICTPage.png",
            title: "ICT in Oss",
            alt: "Pagina met ICT-bedrijven in Oss"
        },
        {
            src: "../Images/ConatctPage.png",
            title: "Contactpagina van Oss",
            alt: "Contactpagina van de gemeente Oss website"
        }
    ];

    function initLightbox() {
        const lightbox = document.getElementById("image-lightbox");
        const lightboxImg = document.getElementById("lightbox-img");
        const lightboxTitle = document.getElementById("lightbox-title");
        const lightboxCounter = document.getElementById("lightbox-counter");
        const closeBtn = document.getElementById("lightbox-close");
        const prevBtn = document.getElementById("lightbox-prev");
        const nextBtn = document.getElementById("lightbox-next");
        const cards = document.querySelectorAll(".gallery-card[data-index]");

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

        cards.forEach((card) => {
            const openFromCard = () => openLightbox(Number(card.dataset.index || 0));
            card.addEventListener("click", openFromCard);
            card.addEventListener("keydown", (event) => {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    openFromCard();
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

    document.addEventListener("DOMContentLoaded", initLightbox);
})();