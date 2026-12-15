(() => {
    const SLIDES = [
        {
            src: "../Images/homepageP.png",
            title: "1. Homepagina (index.html)",
            alt: "Homepagina van het oude portfolio met hero, profielfoto en skill-balken"
        },
        {
            src: "../Images/overmijP.png",
            title: "2. Over mij (overMij.html)",
            alt: "Over mij pagina van het oude portfolio"
        },
        {
            src: "../Images/projectenP.png",
            title: "3. Projecten (projecten.html)",
            alt: "Projectenpagina van het oude portfolio met categoriefilters"
        },
        {
            src: "../Images/werkervaringP.png",
            title: "4. Werkervaring (werkErvaring.html)",
            alt: "Werkervaring pagina van het oude portfolio"
        },
        {
            src: "../Images/contactP.png",
            title: "5. Contact (contact.html)",
            alt: "Contactpagina van het oude portfolio met Formspree formulier"
        }
    ];

    function initFilters() {
        const buttons = document.querySelectorAll(".switch-btn[data-filter]");
        const cards = document.querySelectorAll(".old-card[data-group]");
        if (!buttons.length || !cards.length) return;

        buttons.forEach((btn) => {
            btn.addEventListener("click", () => {
                const group = btn.dataset.filter || "all";

                buttons.forEach((item) => {
                    item.classList.toggle("is-active", item === btn);
                });

                cards.forEach((card) => {
                    const match = group === "all" || card.dataset.group === group;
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
        const triggers = document.querySelectorAll(".old-card[data-index]");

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