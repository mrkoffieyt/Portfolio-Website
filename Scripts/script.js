// Zelf-uitvoerende functie (IIFE) om variabelen netjes af te schermen van de rest van het script
(function () {
    // Sleutelnaam waaronder we het gekozen thema opslaan in de browser
    const STORAGE_KEY = "site-theme";
    // Het <html>-element waarop we het thema-attribuut plaatsen
    const root = document.documentElement;
    // De knop met id="theme-toggle" in de header
    const toggleBtn = document.getElementById("theme-toggle");

    // Past "light" of "dark" toe op de pagina en werkt de knoptekst bij
    function applyTheme(theme) {
        const isLight = theme === "light";

        if (isLight) {
            // Activeert licht thema voor jouw CSS én Bootstrap-componenten
            root.setAttribute("data-theme", "light");
            root.setAttribute("data-bs-theme", "light");
            root.style.colorScheme = "light";
        } else {
            // Verwijdert data-theme zodat de standaard donkere modus actief blijft
            root.removeAttribute("data-theme");
            root.setAttribute("data-bs-theme", "dark");
            root.style.colorScheme = "dark";
        }

        if (toggleBtn) {
            toggleBtn.setAttribute("aria-pressed", String(isLight));
            toggleBtn.textContent = isLight ? "Dark mode" : "Licht mode";
        }
    }

    // Haalt de opgeslagen voorkeur op (standaard "dark") en past die direct toe
    applyTheme(localStorage.getItem(STORAGE_KEY) || "dark");

    // Wisselt bij een klik tussen licht en donker en slaat de keuze op
    if (toggleBtn) {
        toggleBtn.addEventListener("click", function () {
            const nextTheme = root.getAttribute("data-theme") === "light" ? "dark" : "light";
            localStorage.setItem(STORAGE_KEY, nextTheme);
            applyTheme(nextTheme);
        });
    }
})();