(() => {
    const THEME_KEY = "theme";
    const root = document.documentElement;

    let transitionTimer = null;
    let isTransitioning = false;
    let isViewTransitionRunning = false;

    function readSavedTheme() {
        try {
            return window.localStorage.getItem(THEME_KEY);
        } catch (_) {
            return null;
        }
    }

    function writeSavedTheme(theme) {
        try {
            window.localStorage.setItem(THEME_KEY, theme);
        } catch (_) {}
    }

    function getPreferredTheme() {
        const saved = readSavedTheme();
        if (saved === "light" || saved === "dark") return saved;
        try {
            if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) {
                return "light";
            }
        } catch (_) {}
        return "dark";
    }

    function getCurrentTheme() {
        try {
            return root && root.getAttribute("data-theme") === "light" ? "light" : "dark";
        } catch (_) {
            return "dark";
        }
    }

    function updateToggleLabels(theme) {
        try {
            const buttons = document.querySelectorAll(".theme-toggle");
            buttons.forEach((btn) => {
                const nextIsLight = theme === "dark";
                btn.setAttribute("aria-pressed", String(theme === "light"));
                btn.setAttribute("aria-label", nextIsLight ? "Schakel naar light mode" : "Schakel naar dark mode");
                btn.textContent = nextIsLight ? "Light" : "Dark";
            });
        } catch (_) {}
    }

    function applyTheme(theme, persist = true) {
        try {
            if (root) {
                if (theme === "light") {
                    root.setAttribute("data-theme", "light");
                } else {
                    root.removeAttribute("data-theme");
                }
            }
            if (persist) {
                writeSavedTheme(theme);
            }
            updateToggleLabels(theme);
        } catch (_) {}
    }

    // Direct toepassen zodra het script wordt geladen
    applyTheme(getPreferredTheme(), false);

    const MAIN_PAGES = [
        {
            file: "index.html",
            label: "Home",
            icon: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20h5v-6h4v6h5V9.5"/></svg>`
        },
        {
            file: "overMij.html",
            label: "Over mij",
            icon: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-3.5 3.6-6 8-6s8 2.5 8 6"/></svg>`
        },
        {
            file: "projecten.html",
            label: "Projecten",
            icon: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`
        },
        {
            file: "werkErvaring.html",
            label: "Werkervaring",
            icon: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><path d="M2 13h20"/></svg>`
        },
        {
            file: "contact.html",
            label: "Contact",
            icon: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6l-10 7L2 6"/></svg>`
        }
    ];

    function shouldInterceptLink(link, event) {
        try {
            if (!link || !link.href) return false;
            if (event.defaultPrevented || event.button !== 0) return false;
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return false;
            if (link.hasAttribute("download") || link.target === "_blank") return false;

            const hrefAttr = link.getAttribute("href") || "";
            if (!hrefAttr || hrefAttr.startsWith("#") || hrefAttr.startsWith("mailto:") || hrefAttr.startsWith("tel:") || hrefAttr.startsWith("javascript:")) {
                return false;
            }

            const url = new URL(link.href, window.location.href);
            if (url.origin && window.location.origin && url.origin !== window.location.origin) {
                return false;
            }
            if (url.pathname === window.location.pathname && url.hash) {
                return false;
            }
            return true;
        } catch (_) {
            return false;
        }
    }

    function clearTransitionTimer() {
        if (transitionTimer !== null) {
            window.clearTimeout(transitionTimer);
            transitionTimer = null;
        }
    }

    function resetTransitionState() {
        clearTransitionTimer();
        isTransitioning = false;
        if (document.body) {
            document.body.classList.remove("page-leaving");
        }
    }

    function navigateTo(targetUrl) {
        clearTransitionTimer();
        try {
            window.location.assign(targetUrl);
        } catch (_) {
            window.location.href = targetUrl;
        }
    }

    function startPageNavigation(targetUrl) {
        if (isTransitioning || isViewTransitionRunning) return;
        isTransitioning = true;
        clearTransitionTimer();

        applyTheme(getCurrentTheme(), true);

        if (typeof document.startViewTransition === "function") {
            isViewTransitionRunning = true;
            try {
                const vt = document.startViewTransition(() => {
                    navigateTo(targetUrl);
                });
                if (vt && vt.finished && typeof vt.finished.finally === "function") {
                    vt.finished.finally(() => {
                        isViewTransitionRunning = false;
                    });
                } else {
                    isViewTransitionRunning = false;
                }
                return;
            } catch (_) {
                isViewTransitionRunning = false;
            }
        }

        if (document.body) {
            document.body.classList.add("page-leaving");
        }

        transitionTimer = window.setTimeout(() => {
            navigateTo(targetUrl);
        }, 150);
    }

    function initPageTransitions() {
        try {
            resetTransitionState();

            document.addEventListener("click", (event) => {
                try {
                    const targetEl = event.target && event.target.closest ? event.target.closest("a[href]") : null;
                    if (!shouldInterceptLink(targetEl, event)) return;

                    event.preventDefault();

                    if (isTransitioning || isViewTransitionRunning) {
                        return;
                    }

                    startPageNavigation(targetEl.href);
                } catch (_) {
                    resetTransitionState();
                }
            });

            window.addEventListener("pageshow", () => {
                applyTheme(getPreferredTheme(), false);
                resetTransitionState();
            });

            window.addEventListener("pagehide", () => {
                clearTransitionTimer();
            });
        } catch (_) {}
    }

    function initThemeToggle() {
        try {
            updateToggleLabels(getCurrentTheme());

            document.addEventListener("click", (event) => {
                try {
                    const toggle = event.target && event.target.closest ? event.target.closest(".theme-toggle") : null;
                    if (!toggle) return;
                    const current = getCurrentTheme();
                    applyTheme(current === "light" ? "dark" : "light", true);
                } catch (_) {}
            });
        } catch (_) {}
    }

    function resolvePageHref(targetFile, inPagesFolder) {
        if (targetFile === "index.html") {
            return inPagesFolder ? "../index.html" : "index.html";
        }
        return inPagesFolder ? targetFile : `Pages/${targetFile}`;
    }

    function initMobileFloatingNav() {
        try {
            if (!document.body || document.querySelector(".mobile-floating-nav")) return;

            const pathname = (window.location && window.location.pathname) || "";
            const pathParts = pathname.split("/").filter(Boolean);
            const rawFile = pathParts.length > 0 ? pathParts[pathParts.length - 1] : "index.html";
            const currentFile = decodeURIComponent(rawFile || "index.html");
            const inPagesFolder = pathParts.some((part) => decodeURIComponent(part).toLowerCase() === "pages");

            if (!MAIN_PAGES.some((page) => page.file.toLowerCase() === currentFile.toLowerCase())) {
                return;
            }

            const nav = document.createElement("nav");
            nav.className = "mobile-floating-nav";
            nav.setAttribute("aria-label", "Snelle navigatie naar hoofdpagina's");

            MAIN_PAGES.forEach((page) => {
                const link = document.createElement("a");
                link.className = "mobile-floating-btn";
                link.href = resolvePageHref(page.file, inPagesFolder);
                link.innerHTML = page.icon;
                link.title = page.label;
                link.setAttribute("aria-label", page.label);

                if (currentFile.toLowerCase() === page.file.toLowerCase()) {
                    link.classList.add("active");
                    link.setAttribute("aria-current", "page");
                }

                nav.appendChild(link);
            });

            document.body.appendChild(nav);
        } catch (_) {}
    }

    function onReady() {
        initThemeToggle();
        initMobileFloatingNav();
        initPageTransitions();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", onReady, { once: true });
    } else {
        onReady();
    }
})();