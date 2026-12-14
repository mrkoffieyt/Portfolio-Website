(() => {
    const ENDPOINT = "https://formsubmit.co/ajax/mrkoffieyt@gmail.com";

    function initContactForm() {
        const form = document.getElementById("contact-form");
        const statusEl = document.getElementById("form-status");
        const submitBtn = document.getElementById("contact-submit");

        if (!form || !statusEl || !submitBtn) return;

        form.addEventListener("submit", async (event) => {
            event.preventDefault();

            if (!form.checkValidity()) {
                form.reportValidity();
                return;
            }

            const formData = new FormData(form);
            const onderwerp = formData.get("onderwerp");
            if (onderwerp) {
                formData.set("_subject", `Portfolio: ${onderwerp}`);
            }

            const originalBtnHtml = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.textContent = "Versturen...";
            statusEl.classList.remove("is-error", "is-success");
            statusEl.textContent = "Bezig met verzenden naar mrkoffieyt@gmail.com...";

            try {
                const response = await fetch(ENDPOINT, {
                    method: "POST",
                    headers: {
                        "Accept": "application/json"
                    },
                    body: formData
                });

                const data = await response.json().catch(() => ({}));

                if (!response.ok || data.success === "false") {
                    throw new Error(data.message || "Verzenden mislukt.");
                }

                form.reset();
                statusEl.classList.add("is-success");
                statusEl.textContent = "Bedankt! Je bericht is verstuurd naar mrkoffieyt@gmail.com.";
            } catch (error) {
                statusEl.classList.add("is-error");
                statusEl.textContent = "Kon het bericht niet direct versturen. Mail eventueel rechtstreeks naar mrkoffieyt@gmail.com.";
            } finally {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnHtml;
            }
        });
    }

    document.addEventListener("DOMContentLoaded", initContactForm);
})();