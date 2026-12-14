(() => {
    function initContactForm() {
        const form = document.getElementById("contact-form");
        if (!form) return;

        const submitBtn = document.getElementById("contact-submit");
        const successMsg = document.getElementById("success-msg");
        const statusEl = document.getElementById("form-status");
        const resetBtn = document.getElementById("reset-form-btn");

        form.addEventListener("submit", async (event) => {
            event.preventDefault();

            if (!form.checkValidity()) {
                form.reportValidity();
                return;
            }

            const originalBtnText = submitBtn ? submitBtn.textContent : "Bericht Verzenden";

            if (submitBtn) {
                submitBtn.textContent = "Bezig met verzenden...";
                submitBtn.disabled = true;
            }

            if (statusEl) {
                statusEl.classList.remove("is-error", "is-success");
                statusEl.textContent = "Bezig met verzenden...";
            }

            const formData = new FormData(form);

            try {
                const response = await fetch(form.action, {
                    method: "POST",
                    body: formData,
                    headers: {
                        "Accept": "application/json"
                    }
                });

                if (response.ok) {
                    form.reset();
                    form.style.display = "none";
                    if (successMsg) {
                        successMsg.classList.remove("d-none");
                    }
                    if (statusEl) {
                        statusEl.textContent = "";
                    }
                    window.scrollTo({ top: 200, behavior: "smooth" });
                } else {
                    throw new Error("Verzenden mislukt");
                }
            } catch (error) {
                if (statusEl) {
                    statusEl.classList.add("is-error");
                    statusEl.textContent = "Oeps! Er ging iets mis. Probeer het later opnieuw of mail direct naar mrkoffieyt@gmail.com.";
                }
                if (submitBtn) {
                    submitBtn.textContent = originalBtnText;
                    submitBtn.disabled = false;
                }
            }
        });

        if (resetBtn) {
            resetBtn.addEventListener("click", () => {
                if (successMsg) {
                    successMsg.classList.add("d-none");
                }
                form.style.display = "";
                if (submitBtn) {
                    submitBtn.textContent = "Bericht Verzenden";
                    submitBtn.disabled = false;
                }
                if (statusEl) {
                    statusEl.classList.remove("is-error", "is-success");
                    statusEl.textContent = "Wordt direct verstuurd via Formspree.";
                }
            });
        }
    }

    document.addEventListener("DOMContentLoaded", initContactForm);
})();