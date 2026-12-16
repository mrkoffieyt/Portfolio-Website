(() => {
    const THEME_KEY = "theme";
    const root = document.documentElement;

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

    function readSavedTheme() {
        try {
            return localStorage.getItem(THEME_KEY);
        } catch (_) {
            return null;
        }
    }

    function writeSavedTheme(theme) {
        try {
            localStorage.setItem(THEME_KEY, theme);
        } catch (_) {}
    }

    function getPreferredTheme() {
        const saved = readSavedTheme();
        if (saved === "light" || saved === "dark") return saved;
        return window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
    }

    function getCurrentTheme() {
        return root.getAttribute("data-theme") === "light" ? "light" : "dark";
    }

    function updateToggleLabels(theme) {
        document.querySelectorAll(".theme-toggle").forEach((btn) => {
            const nextIsLight = theme === "dark";
            btn.setAttribute("aria-pressed", String(theme === "light"));
            btn.setAttribute("aria-label", nextIsLight ? "Schakel naar light mode" : "Schakel naar dark mode");
            btn.textContent = nextIsLight ? "Light" : "Dark";
        });
    }

    function applyTheme(theme, persist = true) {
        if (theme === "light") {
            root.setAttribute("data-theme", "light");
        } else {
            root.removeAttribute("data-theme");
        }
        if (persist) {
            writeSavedTheme(theme);
        }
        updateToggleLabels(theme);
    }

    applyTheme(getPreferredTheme(), false);

    function shouldInterceptLink(link, event) {
        if (!link || !link.href) return false;
        if (event.defaultPrevented || event.button !== 0) return false;
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return false;
        if (link.hasAttribute("download") || link.target === "_blank") return false;

        const hrefAttr = link.getAttribute("href") || "";
        if (hrefAttr.startsWith("#") || hrefAttr.startsWith("mailto:") || hrefAttr.startsWith("tel:")) {
            return false;
        }

        try {
            const url = new URL(link.href, window.location.href);
            if (url.origin !== window.location.origin) return false;
            if (url.pathname === window.location.pathname && url.hash) return false;
            return true;
        } catch (_) {
            return false;
        }
    }

    function initPageTransitions() {
        if (document.body) {
            document.body.classList.remove("page-leaving");
        }

        document.addEventListener("click", (event) => {
            const link = event.target.closest("a[href]");
            if (!shouldInterceptLink(link, event)) return;

            event.preventDefault();
            const targetUrl = link.href;

            if (document.body) {
                document.body.classList.add("page-leaving");
            }

            window.setTimeout(() => {
                window.location.href = targetUrl;
            }, 160);
        });

        window.addEventListener("pageshow", () => {
            applyTheme(getPreferredTheme(), false);
            if (document.body) {
                document.body.classList.remove("page-leaving");
            }
        });
    }

    function initThemeToggle() {
        updateToggleLabels(getCurrentTheme());

        document.addEventListener("click", (event) => {
            const toggle = event.target.closest(".theme-toggle");
            if (!toggle) return;
            const current = getCurrentTheme();
            applyTheme(current === "light" ? "dark" : "light", true);
        });
    }

    function resolvePageHref(targetFile, inPagesFolder) {
        if (targetFile === "index.html") {
            return inPagesFolder ? "../index.html" : "index.html";
        }
        return inPagesFolder ? targetFile : `Pages/${targetFile}`;
    }

    function initMobileFloatingNav() {
        if (document.querySelector(".mobile-floating-nav")) return;

        const pathParts = window.location.pathname.split("/").filter(Boolean);
        const currentFile = pathParts[pathParts.length - 1] || "index.html";
        const inPagesFolder = pathParts.some((part) => part.toLowerCase() === "pages");

        if (!MAIN_PAGES.some((page) => page.file === currentFile)) return;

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

            if (currentFile === page.file) {
                link.classList.add("active");
                link.setAttribute("aria-current", "page");
            }

            nav.appendChild(link);
        });

        document.body.appendChild(nav);
    }

    document.addEventListener("DOMContentLoaded", () => {
        initThemeToggle();
        initMobileFloatingNav();
        initPageTransitions();
    });
})();