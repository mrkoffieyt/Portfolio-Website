(() => {
    function initProjectFilters() {
        const filterButtons = document.querySelectorAll(".project-filters .filter-chip[data-filter]");
        const projectItems = document.querySelectorAll(".portfolio-grid .project-item[data-category]");

        if (filterButtons.length === 0 || projectItems.length === 0) return;

        function applyFilter(selectedCategory) {
            filterButtons.forEach((btn) => {
                const isActive = btn.dataset.filter === selectedCategory;
                btn.classList.toggle("active", isActive);
                btn.setAttribute("aria-pressed", String(isActive));
            });

            projectItems.forEach((item) => {
                const itemCategory = item.dataset.category;
                const shouldShow = selectedCategory === "all" || itemCategory === selectedCategory;
                item.classList.toggle("is-hidden", !shouldShow);
            });
        }

        filterButtons.forEach((button) => {
            button.addEventListener("click", () => {
                applyFilter(button.dataset.filter || "all");
            });
        });
    }

    document.addEventListener("DOMContentLoaded", initProjectFilters);
})();