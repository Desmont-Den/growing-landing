export function initStorage() {
    // Счётчик посещений
    let visits = Number(sessionStorage.getItem("visits")) || 0;

    visits++;

    sessionStorage.setItem("visits", visits);

    console.log("Количество посещений за сессию:", visits);

    // Восстановление черновика формы
    const savedDraft = localStorage.getItem("draft");

    if (savedDraft) {
        const draft = JSON.parse(savedDraft);

        const nameInput = document.querySelector("#name");
        const emailInput = document.querySelector("#email");
        const phoneInput = document.querySelector("#phone");
        const messageInput = document.querySelector("#message");

        if (nameInput) nameInput.value = draft.name || "";
        if (emailInput) emailInput.value = draft.email || "";
        if (phoneInput) phoneInput.value = draft.phone || "";
        if (messageInput) messageInput.value = draft.message || "";
    }
}