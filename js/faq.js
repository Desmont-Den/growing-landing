export function initFAQ() {
    const questions = document.querySelectorAll(".faq-question");

    for (const button of questions) {
        button.addEventListener("click", () => {
            const faqItem = button.closest(".faq-item");
            const answer = faqItem.querySelector(".faq-answer");
            const icon = button.querySelector("span");
            const isOpen = faqItem.classList.contains("active");

            for (const item of document.querySelectorAll(".faq-item")) {
                item.classList.remove("active");
                item.querySelector(".faq-answer").hidden = true;

                const itemButton = item.querySelector(".faq-question");
                itemButton.setAttribute("aria-expanded", "false");
                itemButton.querySelector("span").textContent = "+";
            }

            if (!isOpen) {
                faqItem.classList.add("active");
                answer.hidden = false;
                button.setAttribute("aria-expanded", "true");
                icon.textContent = "−";
            }
        });
    }
}