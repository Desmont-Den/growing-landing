
import { loadJSON } from "./api.js";

import { setProjects } from "./projects.js";
import { setServices } from "./services.js";
import { setReviews } from "./reviews.js";

// Показывает состояние загрузки данных
function showState(elementId, state, message = "") {
    const element = document.querySelector("#" + elementId);

    element.hidden = state === "success";

    if (state === "loading") {
        element.textContent = "Загрузка данных...";
    }

    if (state === "error") {
        element.textContent = "Ошибка: " + message;
    }

    if (state === "empty") {
        element.textContent = "Данные отсутствуют.";
    }
}

// Кнопка повторной загрузки
const retryButton = document.querySelector("#retry");

let isLoading = false;

// Загрузка данных сайта
export async function reload() {
    if (isLoading) {
        return;
    }

    isLoading = true;
    retryButton.disabled = true;
    retryButton.hidden = true;

    showState("projects-status", "loading");
    showState("services-status", "loading");
    showState("reviews-status", "loading");

    try {
        const [projects, services, reviews] = await Promise.all([
            loadJSON("projects.json"),
            loadJSON("services.json"),
            loadJSON("reviews.json")
        ]);

        setProjects(projects);
        setServices(services);
        setReviews(reviews);

        document.querySelector("#projects-list").hidden = false;
        document.querySelector("#services-list").hidden = false;
        document.querySelector("#review-card").hidden = false;

        showState("projects-status", projects.length === 0 ? "empty" : "success");
        showState("services-status", services.length === 0 ? "empty" : "success");
        showState("reviews-status", reviews.length === 0 ? "empty" : "success");

    } catch (error) {
        document.querySelector("#projects-list").hidden = true;
        document.querySelector("#services-list").hidden = true;
        document.querySelector("#review-card").hidden = true;

        showState("projects-status", "error", error.message);
        showState("services-status", "error", error.message);
        showState("reviews-status", "error", error.message);

        retryButton.hidden = false;

        console.error("Ошибка загрузки данных:", error);

    } finally {
        isLoading = false;
        retryButton.disabled = false;
    }
}

// Повторная загрузка по кнопке
retryButton.addEventListener("click", reload);
