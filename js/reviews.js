
let reviews = [];
let currentIndex = 0;
let intervalId = null;

// Отображение текущего отзыва
function renderSlide() {
    if (reviews.length === 0) {
        return;
    }

    const review = reviews[currentIndex];

    const textEl = document.querySelector("#review-text");
    const authorEl = document.querySelector("#review-author");
    const ratingEl = document.querySelector(".review-stars");
    const counterEl = document.querySelector("#review-counter");
    const avatarEl = document.querySelector("#review-avatar");
    const roleEl = document.querySelector("#review-role");

    textEl.textContent = "«" + review.text + "»";
    authorEl.textContent = review.author;

    ratingEl.textContent =
        "★".repeat(review.rating) +
        "☆".repeat(5 - review.rating);

    counterEl.textContent =
        String(currentIndex + 1).padStart(2, "0") +
        " / " +
        String(reviews.length).padStart(2, "0");

    avatarEl.textContent = review.avatar;
    roleEl.textContent = review.role;
}

// Следующий отзыв
function nextSlide() {
    if (reviews.length === 0) {
        return;
    }

    currentIndex = (currentIndex + 1) % reviews.length;
    renderSlide();
}

// Предыдущий отзыв
function prevSlide() {
    if (reviews.length === 0) {
        return;
    }

    currentIndex =
        (currentIndex - 1 + reviews.length) % reviews.length;

    renderSlide();
}

// Запуск автоматического переключения
function startSlider() {
    if (intervalId !== null || reviews.length < 2) {
        return;
    }

    intervalId = setInterval(nextSlide, 2000);
}

// Остановка автоматического переключения
function stopSlider() {
    clearInterval(intervalId);
    intervalId = null;
}

// Загрузка отзывов из JSON
export function setReviews(data) {
    reviews = data;
    currentIndex = 0;

    stopSlider();

    if (reviews.length > 0) {
        renderSlide();
        startSlider();
    }
}

// Подключение кнопок и управления слайдером
export function initReviews() {
    const prevButton = document.querySelector("#prev-review");
    const nextButton = document.querySelector("#next-review");
    const slider = document.querySelector("#reviews");

    if (!prevButton || !nextButton || !slider) {
        return;
    }

    prevButton.addEventListener("click", prevSlide);
    nextButton.addEventListener("click", nextSlide);

    slider.addEventListener("mouseenter", stopSlider);
    slider.addEventListener("mouseleave", startSlider);
}
