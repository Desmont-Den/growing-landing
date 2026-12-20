
console.log("Лабораторная работа №8");

const developer = {
    name: "Денис",
    position: "Веб-разработчик",
    age: 18,
    projectCount: 8,
    monthsLearning: 2,
    skil: 4,
    isAvailable: true,
  
    contacts: {
        email: "student@example.com",
        phone: "+996888888888",
        city: "Бишкек"
    },
    skills: ["HTML", "CSS", "JavaScript", "Git", "Figma"]
};

// const mmm = "name";

// developer.mmm = "name"
// developer[mmm] = "Denis"




for (let i = 0; i < developer.skills.length; i++) {
    console.log(developer.skills[i]);
}
let oldSkill = developer.skills[2];

developer.skills[2] = "TypeScript" ;

developer.skills.push("React");
// document.querySelector("#skills-count").textContent =
//    developer.skills.length;
console.log("Новая длина массива:", developer.skills.length);
console.log("Добавленный элемент:", developer.skills[developer.skills.length - 1]);
let removedSkill = developer.skills.pop();
// document.querySelector("#skills-count").textContent =
//    developer.skills.length;
console.log(removedSkill);
console.log(developer.skills);

let i = 0;
 while (i < developer.skills.length) {
    console.log(developer. skills[i] ) ;
    i++;
}

for (const skill of developer.skills) {
    console.log(skill)
}


const skillsList = document.querySelector("#skills-list");

for (let i = 0; i < developer.skills.length; i++) {
    const span = document.createElement("span");

    span.classList.add("skill"); // coхраняем класс в css
    span.textContent = developer.skills[i];

    skillsList.appendChild(span);
}
// Задание 11. Массив услуг
developer.services = [
    {
        icon: "◈",
        title: "Лендинги",
        description: "Современные одностраничные сайты с понятной структурой.",
        value: "landing"
    },
    {
        icon: "▦",
        title: "Разработка сайта",
        description: "Создание адаптивных сайтов для разных устройств.",
        value: "website"
    },
    {
        icon: "⌘",
        title: "Веб-дизайн",
        description: "Создание удобных и привлекательных интерфейсов.",
        value: "design"
    }
];

// // Задание 14. Добавление четвёртой услуги
// developer.services.push({
//     icon: "⚙",
//     title: "Веб-приложения",
//     description: "Разработка интерактивных веб-приложений."
// });

// // Задание 13. Создание карточек услуг
// const servicesList = document.querySelector("#services-list");

// for (let i = 0; i < developer.services.length; i++) {
//     const service = developer.services[i];

//     // Создаём карточку
//     const article = document.createElement("article");
//     article.classList.add("service-card");

//     // Иконка
//     const icon = document.createElement("span");
//     icon.classList.add("service-icon");
//     icon.textContent = service.icon;

//     // Номер карточки
//     const number = document.createElement("span");
//     number.classList.add("card-number");
//     number.textContent = String(i + 1).padStart(2, "0");

//     // Заголовок
//     const title = document.createElement("h3");
//     title.textContent = service.title;

//     // Описание
//     const description = document.createElement("p");
//     description.textContent = service.description;

//     // Стрелка
//     const arrow = document.createElement("span");
//     arrow.classList.add("card-arrow");
//     arrow.textContent = "↗";

//     // Добавляем элементы в карточку по порядку
//     article.appendChild(icon);
//     article.appendChild(number);
//     article.appendChild(title);
//     article.appendChild(description);
//     article.appendChild(arrow);

//     // Добавляем карточку в контейнер
//     servicesList.appendChild(article);
// }
// console.log("Первая услуга:", developer.services[0].title);
// console.log("Количество услуг:", developer.services.length);


// for (let i = 0; i < developer.skills.length; i++) {
//     console.log(developer.skills[i]);
// }
// console.log(developer. skills [0] ) ;
// console.log(developer. skills [1] ) ;
// console. log(developer. skills [2] ) ;

console.log("Имя:", developer.name);
console.log("Профессия:", developer.position);



console.log("Тип имени:", typeof developer.name);
console.log("Тип возраста:", typeof developer.age);
console.log("Тип количества проектов:", typeof developer.projectCount);
console.log("Тип статуса:", typeof developer.isAvailable);


console.log("Email:", developer.contacts.email);
console.log("Телефон:", developer.contacts.phone);
console.log("Город:", developer.contacts.city);








console.log("Имя:", developer["name"]);
console.log("Город:", developer["contacts"]["city"]);


console.log("Прежняя профессия:", developer.position);

developer["position"] = "JavaScript Developer";

console.log("Новая профессия:", developer.position);
console.log("Количество проектов:", developer.projectCount);
console.log("Месяцев обучения:", developer.monthsLearning);


developer.status = "Учусь и работаю";
developer.contacts["telegram"] = "@student_demo";

console.log("Статус:", developer.status);
console.log("Telegram:", developer.contacts.telegram);



console.log("Есть portfolioUrl:", "portfolioUrl" in developer);
console.log("Есть contacts:", "contacts" in developer);
console.log("Есть email в contacts:", "email" in developer.contacts);


developer.middleName = undefined;
developer.contacts.telegram = null;

console.log("Есть middleName:", "middleName" in developer);
console.log(
    "middleName равен undefined:",
    developer.middleName === undefined
);

console.log("Есть telegram:", "telegram" in developer.contacts);
console.log(
    "telegram равен null:",
    developer.contacts.telegram === null
);


developer.tempNote = "Временная заметка";
delete developer.tempNote;

console.log("Есть tempNote:", "tempNote" in developer);
console.log("Значение tempNote:", developer.tempNote);


document.querySelector("#developer-name").textContent =
    "Привет! Я " + developer.name + " 👋";






document.querySelector("#developer-city").textContent =
    "Город: " + developer.contacts.city;

document.querySelector("#developer-email").textContent =
    "Email: " + developer.contacts.email;

document.querySelector("#stat-projects").textContent =
    developer.projectCount;

document.querySelector("#stat-experience").textContent =
    developer.monthsLearning;

document.querySelector("#stat-skills").textContent =
    developer.skil;


if (developer.isAvailable === true) {
    document.querySelector("#developer-status").textContent =
        "Открыт к новым проектам";
} else {
    document.querySelector("#developer-status").textContent =
        "Сейчас не принимаю проекты";
}

console.log("Итоговый объект:", developer);
console.log("Лабораторная работа №8 завершена");



// лабораторная номер 10 

//1
function sayHello() {
    console.log("Привет, Growing Landing!")
}

sayHello();
sayHello();


// 2
function greet(name) {
    console.log(`Привет, ${name}!`)
}

greet("Айбек");
greet("Алина");


// 3
function calculateTotal(price, quantity) {
    return price * quantity
}

const total = calculateTotal(500, 3)
console.log(total)


//4
function calculateDiscount(price, percent) {
    return price - price * percent / 100
}

const finalPrice = calculateDiscount(1000, 15);
console.log(finalPrice); 


// 5 с ретурн и без
function printNumber() {
    console.log(25)
}

function returnNumber() {
    return 10
}

const a = printNumber();
const b = returnNumber();

console.log(a);
console.log(b);


// 6 лок переменные 
function getDeveloperInfo() {
    const info = developer.name;
    return info;
}

console.log(getDeveloperInfo());



// 7 функция экспрешин 
const getProjectCount = function () {
    return developer.projectCount;
}

console.log(getProjectCount());


// 8 стрелочнная
const getExperience = () => developer.monthsLearning;
console.log(getExperience());


// 9 сравнение
function first() {
    return "Java Script";
}

const second = function() {
    return "Java Script";
}

const third = () => "Java Script";

console.log(first(), second(), third())


// 10 
function showSkills(skills) {
    for (let i = 0; i < developer.skills.length; i++) {
        console.log(developer.skills[i])
    }
}

showSkills(developer.skills);


// 11 
function createSkillTag(skill) {
    const span = document.createElement("span");
    
    span.classList.add("skill");
    span.textContent = skill;

    return span;
}


// 12
function renderSkills(skills) {
    const skillsList = document.querySelector("#skills-list");

    skillsList.replaceChildren();

    for (let i = 0; i < skills.length; i++) {
        skillsList.appendChild(createSkillTag(skills[i]));
    }
}

renderSkills(developer.skills)


//13

function createServiceCard(service, index) {
    const article = document.createElement("article");
    article.classList.add("service-card");

    const icon = document.createElement("span");
    icon.classList.add("service-icon");
    icon.textContent = service.icon;

    const number = document.createElement("span");
    number.classList.add("card-number");
    number.textContent = String(index + 1).padStart(2, "0");

    const title = document.createElement("h3");
    title.textContent = service.title;

    const description = document.createElement("p");
    description.textContent = service.description;

    const arrow = document.createElement("span");
    arrow.classList.add("card-arrow");
    arrow.textContent = "↗";















// 14 задание .................
    // Кнопка заказа услуги
const button = document.createElement("button");

button.type = "button";
button.classList.add("service-button");
button.textContent = "Заказать";
button.dataset.service = service.value;

    article.appendChild(icon);
    article.appendChild(number);
    article.appendChild(title);
    article.appendChild(description);
    article.appendChild(arrow);

    article.appendChild(button);

    return article;
}


// 14
function renderServices(services) {
    const servicesList = document.querySelector("#services-list");
    servicesList.replaceChildren();

    for (let i = 0; i < services.length; i++) {
        servicesList.appendChild(createServiceCard(services[i], i));
    }
}

// лаба 15 задание 5
export function setServices(data) {
    developer.services = data;
    renderServices(developer.services);
}
renderServices(developer.services);


//15
developer.services.push({
    icon: "⚙",
    title: "Веб-приложения",
    description: "Разработка интерактивных веб-приложений.",
    value: "web-app"
});
renderSkills(developer.skills);
renderServices(developer.services);




// ___________________________________________//
//Лабораторная работа номер 11 
//____________________________________________//


// task 2 Находим кнопку темы

// const themeBtn = document.querySelector("#theme-toggle");
// console.log(themeBtn);


// //task 3-5 Реакция на click

// themeBtn.addEventListener( "click", (event) => {
//     console.log(event.type);
//     console.log(event.target);

//         document.body.classList.toggle("dark");

//          const isDark = document.body.classList.contains("dark");

//     themeBtn.textContent = isDark ? "☀️" : "🌙";

//     themeBtn.setAttribute(
//         "aria-label",
//         isDark ? "Включить светлую тему" : "Включить тёмную тему"
//     );

//     themeBtn.setAttribute("aria-pressed", String(isDark));
// }
// );

// лаба 14

// Задание 03. Сохранение темы

// Находим кнопку переключения темы
const themeBtn = document.querySelector("#theme-toggle");

// Функция применения темы
function applyTheme(dark) {
    document.body.classList.toggle("dark", dark);

    themeBtn.textContent = dark ? "☀️" : "🌙";

    themeBtn.setAttribute(
        "aria-label",
        dark ? "Включить светлую тему" : "Включить тёмную тему"
    );

    themeBtn.setAttribute("aria-pressed", String(dark));
}

// Восстанавливаем сохранённую тему при загрузке
applyTheme(localStorage.getItem("theme") === "dark");

// Обработчик нажатия на кнопку
themeBtn.addEventListener("click", () => {

    const dark = !document.body.classList.contains("dark");

    applyTheme(dark);

    localStorage.setItem("theme", dark ? "dark" : "light");
});


// 6 
const questions = document.querySelectorAll(".faq-question");

console.log("Количество вопросов:", questions.length);

for (const button of questions) {
    console.log(button.textContent);
}


// 8
// for (const button of questions) {
//     button.addEventListener("click", () => {
//         const faqItem = button.closest(".faq-item");
//         const answer = faqItem.querySelector(".faq-answer");
//         faqItem.classList.toggle("active");
//         answer.hidden = !faqItem.classList.contains("active");
//     })
// }

//9
// for (const button of questions) {
//     button.addEventListener("click", () => {
//         const faqItem = button.closest(".faq-item");
//         const answer = faqItem.querySelector(".faq-answer");
//         const isOpen = faqItem.classList.contains("active");
//         for (const item of document.querySelectorAll(".faq-item")) {
//             item.classList.remove("active");
//             item.querySelector(".faq-answer").hidden = true;
//         }
//         if (!isOpen) {
//             faqItem.classList.add("active");
//             answer.hidden = false;
//         }
//     });
// }

//10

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

//11

let reviews = [
    {
        text: "Аккуратный адаптивный сайт и приятный интерфейс. Отличная учебная работа!",
        author: "Алина М.",
        rating: 5,
        avatar: "АМ",
        role: "Учебный отзыв (вымышленный)",
    },
    {
        text: "Видно, что проект постепенно развивается. Хорошая структура и оформление.",
        author: "Максим К.",
        rating: 4,
        avatar: "МК",
        role: "Учебный отзыв (вымышленный)",
    },
    {
        text: "Интересный учебный проект. Особенно понравилось внимание к деталям.",
        author: "Елена С.",
        rating: 5,
        avatar: "ЕС",
        role: "Учебный отзыв (вымышленный)",
    },
    {
        text: "Ну если честно говорить ну такое себе, мне не очень понравилось, так на 6-ку из 10 максимум",
        author: "Ярослав Х.",
        rating: 3,
        avatar: "ЯХ",
        role: "Диванный критик"
    },
    {
        text: "Слабенько 😒, вот мой сайт гораздо круче!",
        author: "Илья В.",
        rating: 0,
        avatar: "??",
        role: "Expert 😎"
    },
    {
    text: "Зачем писать код если есть Cloude",
    author: "Максат И.",
    rating: 2,
    avatar: "Cloude",
    role: "Вайб-кодер" 
    }
    
];
let currentIndex = 0;

console.log(reviews[currentIndex]);


//12

function renderSlide() {

    const review = reviews[currentIndex];

    const textEl = document.querySelector("#review-text");
    const authorEl = document.querySelector("#review-author");
    const ratingEl = document.querySelector(".review-stars");
    const counterEl = document.querySelector("#review-counter");
    const avatarEl = document.querySelector("#review-avatar");
    const roleEL = document.querySelector("#review-role");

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
        roleEL.textContent = review.role;

}

// лаба 15 задание 5 
export function setReviews(data) {
    reviews = data;
    currentIndex = 0;

    if (reviews.length > 0) {
        renderSlide();
        startSlider();
    } else {
        stopSlider();
    }
}

//13-15

const prevButton = document.querySelector("#prev-review");
const nextButton = document.querySelector("#next-review");

// function nextSlide() {

//     if (currentIndex + 1 < reviews.length){  
//         currentIndex = (currentIndex + 1) % reviews.length;
//         renderSlide();
//     } 
// }
function nextSlide() {


    currentIndex = (currentIndex + 1) % reviews.length;
    renderSlide();

}
// function prevSlide() {

//     if (currentIndex > 0) {
//         currentIndex--;
//         renderSlide();
//     }
// }
function prevSlide() {
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
    renderSlide();
}
 




prevButton.addEventListener("click", prevSlide);

nextButton.addEventListener("click", nextSlide);

renderSlide();

// лаба 14

// Задание 09. Автоматическое переключение отзывов.

// setInterval(function() {
//     nextSlide();
// }, 2000);


// лаба 14 
// Задание 10. Управление таймером слайдера.

const slider = document.querySelector("#reviews");

// Храним ID таймера.
let intervalId = null;

// Запускаем автоматическое переключение.
function startSlider() {

    // Если таймер уже работает, ничего не делаем.
    if (intervalId !== null) {
        return;
    }

    intervalId = setInterval(nextSlide, 2000);
}

// Останавливаем автоматическое переключение.
function stopSlider() {

    clearInterval(intervalId);

    intervalId = null;
}

// Остановка при наведении курсора.
slider.addEventListener("mouseenter", stopSlider);

// Возобновление, когда курсор уходит.
slider.addEventListener("mouseleave", startSlider);

// Первый запуск таймера.
startSlider();










// =====================================================
// ЛАБОРАТОРНАЯ РАБОТА №12
// МЕТОДЫ МАССИВОВ И ДИНАМИЧЕСКОЕ ПОРТФОЛИО
// =====================================================


// Задание 01. Массив из 12 объектов-проектов.

let projects = [
    {
        id: "p01",
        title: "Creative Studio",
        description: "Современный лендинг творческой студии с адаптивной сеткой.",
        category: "landing",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 5,
        year: 2026,
        image: "creative-studio.webp"
    },
    {
        id: "p02",
        title: "Travel Landing",
        description: "Страница туристического сервиса с яркими блоками и маршрутами.",
        category: "landing",
        technologies: ["HTML", "CSS"],
        rating: 4,
        year: 2025,
        image: "travel-landing.webp"
    },
    {
        id: "p03",
        title: "Coffee House",
        description: "Лендинг небольшой кофейни с меню и контактной информацией.",
        category: "landing",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 5,
        year: 2026,
        image: "coffe-house.jpg"
    },
    {
        id: "p04",
        title: "Green Energy",
        description: "Информационная страница об экологичных решениях.",
        category: "landing",
        technologies: ["HTML", "CSS"],
        rating: 3,
        year: 2024,
        image: "green-energy.webp"
    },
    {
        id: "p05",
        title: "Sneaker Shop",
        description: "Каталог обуви с карточками товаров.",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 5,
        year: 2026,
        image: "sheaker-shop.jpg"
    },
    {
        id: "p06",
        title: "Book Store",
        description: "Макет книжного магазина с разделами и подборками книг.",
        category: "shop",
        technologies: ["HTML", "CSS"],
        rating: 4,
        year: 2025,
        image: "bookshop.jpg"
    },
    {
        id: "p07",
        title: "Gadget Market",
        description: "Магазин техники с карточками устройств.",
        category: "shop",
        technologies: ["HTML", "CSS", "React"],
        rating: 5,
        year: 2026,
        image: "gadget-market.jpg"
    },
    {
        id: "p08",
        title: "Plant Store",
        description: "Витрина комнатных растений с каталогом товаров.",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 3,
        year: 2024,
        image: "plant-store.jpg"
    },
    {
        id: "p09",
        title: "Task Manager",
        description: "Приложение для организации задач.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript", "React"],
        rating: 5,
        year: 2026,
        image: "task-manager.jpg"
    },
    {
        id: "p10",
        title: "Weather App",
        description: "Интерфейс погодного приложения.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2025,
        image: "weather-app.jpg"
    },
    {
        id: "p11",
        title: "Study Planner",
        description: "Планировщик учебных занятий и личных целей.",
        category: "app",
        technologies: ["HTML", "CSS", "React"],
        rating: 5,
        year: 2026,
        image: "study-planner.jpg" 
    },
    {
        id: "p12",
        title: "Finance Tracker",
        description: "Учебный интерфейс для учёта расходов и доходов.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2024,
        image: "finance-tracker.png"
    }
];


console.log("Все проекты:", projects);
console.log("Количество проектов:", projects.length);

//// лаба 14 

// Задание 01. Работа с JSON

// Преобразуем массив projects в JSON-строку
const jsonProjects = JSON.stringify(projects);

// Восстанавливаем массив из JSON-строки
const restored = JSON.parse(jsonProjects);

// Сравниваем типы и количество элементов
console.log("Исходный тип:", typeof projects);
console.log("Тип JSON:", typeof jsonProjects);
console.log("Восстановленный массив:", restored);
console.log("Количество проектов:", restored.length);



// Задание 04. Получаем названия проектов через map().

const projectTitles = projects.map(function(project) {
    return project.title;
});

console.log("Названия проектов:", projectTitles);


// Задание 05. Ищем проект через find().

const foundProject = projects.find(function(project) {
    return project.id === "p03";
});

console.log("Найденный проект:", foundProject);

const missingProject = projects.find(function(project) {
    return project.id === "p99";
});

console.log("Несуществующий проект:", missingProject);

if (missingProject !== undefined) {
    console.log("Название:", missingProject.title);
} else {
    console.log("Проект с таким ID не найден.");
}


// Задание 06. Проверяем технологии через some() и includes().

const hasReact = projects.some(function(project) {
    return project.technologies.includes("React");
});

const hasVue = projects.some(function(project) {
    return project.technologies.includes("Vue");
});

console.log("Есть проект с React:", hasReact);
console.log("Есть проект с Vue:", hasVue);


// Получаем элементы HTML.

const projectsList = document.querySelector("#projects-list");
const countElement = document.querySelector("#count");
const emptyState = document.querySelector("#empty-state");
const showMoreButton = document.querySelector("#show-more");

const categoryButtons = document.querySelectorAll(".category");
const technologySelect = document.querySelector("#tech");
const sortSelect = document.querySelector("#sort");


// Общее состояние интерфейса.

let category = "all";
let technology = "all";
let sortBy = "default";
let limit = 4;
// лаба 14 
// задание 8
let showFavorites = false;
// лаба 14

// Задание 04. Сохранение фильтров.

function saveFilters() {
    localStorage.setItem("filters", JSON.stringify({
        category,
        technology,
        sortBy
    }));
}

// Получаем сохранённые настройки.
const saved = JSON.parse(localStorage.getItem("filters") ?? "{}");

// Восстанавливаем значения переменных.
category = saved.category ?? category;
technology = saved.technology ?? technology;
sortBy = saved.sortBy ?? sortBy;

// Восстанавливаем выбранную категорию.
categoryButtons.forEach(function(button) {
    button.classList.toggle(
        "is-selected",
        button.dataset.category === category
    );
});


// Восстанавливаем значения списков.
technologySelect.value = technology;
sortSelect.value = sortBy;










//////////////////////////////////////////////////////////////
let query = "";

const searchInput = document.querySelector("#project-search");
const clearSearchButton = document.querySelector("#clear-search");
/////////////////////////////////////////////////////////////////






// Задание 07. Создаём одну карточку проекта.

/// лаба 14 

// Задание 07. Избранные проекты.

// Загружаем сохранённые ID проектов.
let favorites = JSON.parse(
    localStorage.getItem("favorites") ?? "[]"
);

function createProjectCard(project) {

    const article = document.createElement("article");
    article.classList.add("project-card");





////-===================================================================================================
    const image = document.createElement("img");
    image.classList.add("project-image");
    image.src = project.image;
    image.alt = project.title;
//=======================================================================================================













    const content = document.createElement("div");
    content.classList.add("project-meta");

    const title = document.createElement("h3");
    title.textContent = project.title;

    // лаба 14 
    // задание 7

    // Кнопка избранного.
const favoriteButton = document.createElement("button");

favoriteButton.type = "button";
favoriteButton.classList.add("favorite-button");

const isFavorite = favorites.includes(project.id);

favoriteButton.textContent = isFavorite ? "♥" : "♡";

favoriteButton.classList.toggle("is-favorite", isFavorite);

favoriteButton.setAttribute(
    "aria-label",
    isFavorite ? "Убрать из избранного" : "Добавить в избранное"
);

// Нажатие на кнопку.
favoriteButton.addEventListener("click", function() {

    if (favorites.includes(project.id)) {

        favorites = favorites.filter(function(id) {
            return id !== project.id;
        });

    } else {

        favorites.push(project.id);

    }

    // Сохраняем избранное.
    localStorage.setItem("favorites", JSON.stringify(favorites));


    // Обновляем карточки.
    updateProjects();
});

///
///
///

    const description = document.createElement("p");
    description.classList.add("project-description");
    description.textContent = project.description;

    const technologiesList = document.createElement("div");
    technologiesList.classList.add("project-technologies");

    project.technologies.forEach(function(technologyName) {

        const tag = document.createElement("span");
        tag.classList.add("project-tech");
        tag.textContent = technologyName;

        technologiesList.appendChild(tag);
    });

    const details = document.createElement("div");
    details.classList.add("project-details");

    const rating = document.createElement("span");
    rating.classList.add("project-rating");
    rating.textContent = "★ " + project.rating + " / 5";

    const year = document.createElement("span");
    year.textContent = String(project.year);

    details.appendChild(rating);
    details.appendChild(year);

    content.appendChild(title);
    content.appendChild(description);
    // задание 7
    content.appendChild(favoriteButton);
    //
    content.appendChild(technologiesList);
    content.appendChild(details);

    article.appendChild(image);
    article.appendChild(content);

    return article;
}


// Задание 08. Выводим карточки проектов.

function renderProjects(projectsToRender, limit = 4) {

    projectsList.textContent = "";

    const visibleProjects = projectsToRender.slice(0, limit);

    visibleProjects.forEach(function(project) {

        const card = createProjectCard(project);

        projectsList.appendChild(card);
    });
}


// Задание 09. Фильтрация по категории.

function filterProjects(projectsToFilter, category = "all") {

    if (category === "all") {
        return projectsToFilter;
    }

    return projectsToFilter.filter(function(project) {
        return project.category === category;
    });
}


// Задание 10. Фильтрация по технологии.

function filterByTechnology(projectsToFilter, technology = "all") {

    if (technology === "all") {
        return projectsToFilter;
    }

    return projectsToFilter.filter(function(project) {
        return project.technologies.includes(technology);
    });
}


// Поиск проектов по названию, описанию и технологиям.

function searchProjects(projectsToSearch, query = "") {

    const searchText = query.trim().toLowerCase();

    if (searchText === "") {
        return projectsToSearch;
    }

    return projectsToSearch.filter(function(project) {

        const title = project.title.toLowerCase();
        const description = project.description.toLowerCase();

        const technologyFound = project.technologies.some(function(tech) {
            return tech.toLowerCase().includes(searchText);
        });

        return title.includes(searchText) ||
               description.includes(searchText) ||
               technologyFound;
    });
}


// Задание 11. Сортировка проектов.

function sortProjects(projectsToSort, sortBy = "default") {

    const sortedProjects = [...projectsToSort];

    if (sortBy === "title-asc") {

        sortedProjects.sort(function(a, b) {
            return a.title.localeCompare(b.title);
        });

    } else if (sortBy === "title-desc") {

        sortedProjects.sort(function(a, b) {
            return b.title.localeCompare(a.title);
        });

    } else if (sortBy === "rating") {

        sortedProjects.sort(function(a, b) {
            return b.rating - a.rating;
        });

    } else if (sortBy === "year") {

        sortedProjects.sort(function(a, b) {
            return b.year - a.year;
        });

    } else if (sortBy === "year") {

        sortedProjects.sort(function(b, a) {
            return a.year - b.year;
        });
    }

    return sortedProjects;
}


// Задание 12. Обновляем счётчик.

function updateCounter(count) {

    const displayedCount = Math.min(count, limit);

    countElement.textContent =
        "Найдено: " + count + " из " + projects.length +
        " · Показано: " + displayedCount;
}


// Задание 13. Показываем ещё четыре проекта.

function showMore() {

    limit += 4;

    updateProjects();
}


// Задание 14. Сообщение, если проекты не найдены.

function updateEmptyState(filteredProjects) {

    const noProjects = filteredProjects.length === 0;

    emptyState.classList.toggle("is-empty", noProjects);

    emptyState.hidden = !noProjects;

    showMoreButton.hidden = limit >= filteredProjects.length;
}


// Задание 15. Единое обновление проектов.

function updateProjects() {

    let filteredProjects = searchProjects(projects, query);

    // лаба 14 
    // задание 8
    // Фильтр избранных проектов.
    if (showFavorites) {
    filteredProjects = filteredProjects.filter(function(project) {
        return favorites.includes(project.id);
    });
    }


///

    filteredProjects = filterProjects(filteredProjects, category);

    filteredProjects = filterByTechnology(
        filteredProjects,
        technology
    );

    filteredProjects = sortProjects(
        filteredProjects,
        sortBy
    );

    renderProjects(filteredProjects, limit);

    updateCounter(filteredProjects.length);

    updateEmptyState(filteredProjects);
}

// лаба 15 задание 5 

export function setProjects(data) {
    projects = data;
    updateProjects();
}


// Нажатия на кнопки категорий.

categoryButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        category = button.dataset.category;

        limit = 4;

        categoryButtons.forEach(function(categoryButton) {

            categoryButton.classList.toggle(
                "is-selected",
                categoryButton.dataset.category === category
            );
        });

        saveFilters();
        updateProjects();
    });
});


// Изменение технологии.

technologySelect.addEventListener("change", function() {

    technology = technologySelect.value;

    limit = 4;

    saveFilters();

    updateProjects();    
});


// Изменение сортировки.

sortSelect.addEventListener("change", function() {

    sortBy = sortSelect.value;

    limit = 4;

    saveFilters();
    updateProjects();
});


// Кнопка «Показать ещё».

showMoreButton.addEventListener("click", showMore);


// Обновляем проекты при загрузке страницы.

updateProjects();
// лаба 14
    // Задание 08. Фильтр избранного.

const favoritesFilter = document.querySelector("#favorites-filter");

favoritesFilter.addEventListener("click", function() {

    showFavorites = !showFavorites;

    favoritesFilter.classList.toggle("is-selected", showFavorites);

    limit = 4;

    updateProjects();
});


// Обновляем статистику.

developer.projectCount = projects.length;

document.querySelector("#stat-projects").textContent =
    projects.length;

console.log("Лабораторная работа №12 завершена");


searchInput.addEventListener("input", function() {

    query = searchInput.value;

    limit = 4;

    // updateProjects();
    delayedUpdate();
});

// лаба 14

// Задание 11. Функция debounce.

function debounce(fn, delay = 300) {

    let timerId;

    return (...args) => {

        clearTimeout(timerId);

        timerId = setTimeout(() => {
            
            fn(...args)
        }, delay);

    };
}

const delayedUpdate = debounce(updateProjects, 300);

//////////



// лаба 14 

// Задание 12. Создание Promise.

function sendForm(success = true) {

    return new Promise((resolve, reject) => {

        setTimeout(() => {

            if (success) {
                resolve("Заявка принята!");
            } else {
                reject(new Error("Ошибка отправки"));
            }

        }, 2000);

    });
}

    ///

clearSearchButton.addEventListener("click", function() {

    searchInput.value = "";

    query = "";

    limit = 4;

    updateProjects();
});

// Счётчик символов сообщения

const messageInput = document.querySelector("#contact-message");
const messageCount = document.querySelector("#message-count");


// лаба 14

function updateMessageCounter() {
    messageCount.textContent = messageInput.value.length;
}

messageInput.addEventListener("input", function() {
    updateMessageCounter();
});

// messageInput.addEventListener("input", function() {
//     messageCount.textContent = messageInput.value.length;
// });

// 12 ////////////////////////////////////////////////////////////
/////////////////////////////////////////////////////////////////
/////////////////////////////////////////////////////////////////
/////////////////////////////////////////////////////////////////
// Проверка сообщения

function validateMessage(message) {
    const cleanMessage = message.trim();

    return cleanMessage.length >= 10 && cleanMessage.length <= 500;
}

const messageError = document.querySelector("#message-error");

messageInput.addEventListener("input", function() {
    const isValid = validateMessage(messageInput.value);

    if (!isValid) {
        showResult(messageInput, messageError, "Сообщение должно содержать от 10 до 500 символов.");
    } else {
        showResult(messageInput, messageError, "");
    }
});

// Задание 07. Получение данных формы
const contactForm = document.querySelector("#contact-form");

// лаба 14 
// задание 14 

// Элементы состояния формы.
const status = document.querySelector("#form-status");
const spinner = status.querySelector(".spinner");
const statusText = document.querySelector("#status-text");
const sendBtn = document.querySelector("#send-btn");























// лаба 14 
// задание 13 

// Флаг, который запрещает повторную отправку.

// Очистка ошибок и стилей полей.
function clearValidation() {
    const inputs = [
        nameInput,
        emailInput,
        phoneInput,
        serviceInput,
        messageInput,
        consentInput
    ];

    inputs.forEach(function(input) {
        input.classList.remove("valid", "invalid");
        input.setAttribute("aria-invalid", "false");
    });

    const errors = [
        nameError,
        emailError,
        phoneError,
        serviceError,
        messageError,
        consentError
    ];

    errors.forEach(function(error) {
        error.textContent = "";
    });
}

// лаба 14 
// задание 14

// Изменение состояния формы.
function setState(type, message = "") {

    status.classList.remove("loading", "success", "error");

    status.classList.add(type);

    status.hidden = false;

    spinner.hidden = type !== "loading";

    statusText.textContent = message;

    sendBtn.disabled = type === "loading";
}

// Запрещаем повторную отправку формы.

let sending = false;

contactForm.addEventListener("submit", async function(event) {

    event.preventDefault();
    console.log("Нажатие кнопки отправки");

    if (sending) {
        return;
    }

    // лаба 14 
    // задание 14

        // Скрываем результат предыдущей отправки.
    status.hidden = true;
    status.classList.remove("loading", "success", "error");






    // Проверка имени.
    const isNameValid = validateName(nameInput.value);

    if (!isNameValid) {
        showResult(nameInput, nameError, "Введите корректное имя.");
    } else {
        showResult(nameInput, nameError, "");
    }

    // Проверка Email.
    const isEmailValid = validateEmail(emailInput.value);

    if (!isEmailValid) {
        showResult(emailInput, emailError, "Введите корректный Email.");
    } else {
        showResult(emailInput, emailError, "");
    }

    // Проверка телефона.
    const isPhoneValid = validatePhone(phoneInput.value);

    if (!isPhoneValid) {
        showResult(phoneInput, phoneError, "Введите корректный номер телефона.");
    } else {
        showResult(phoneInput, phoneError, "");
    }

    // Проверка услуги.
    const isServiceValid = validateService(serviceInput.value);

    if (!isServiceValid) {
        showResult(serviceInput, serviceError, "Выберите услугу.");
    } else {
        showResult(serviceInput, serviceError, "");
    }

    // Проверка сообщения.
    const isMessageValid = validateMessage(messageInput.value);

    if (!isMessageValid) {
        showResult(messageInput, messageError, "Сообщение должно содержать от 10 до 500 символов.");
    } else {
        showResult(messageInput, messageError, "");
    }

    // Проверка согласия.
    const isConsentValid = validateConsent(consentInput);

    if (!isConsentValid) {
        showResult(consentInput, consentError, "Необходимо дать согласие.");
    } else {
        showResult(consentInput, consentError, "");
    }

    // Проверяем все шесть условий.
    const isFormValid =
        isNameValid &&
        isEmailValid &&
        isPhoneValid &&
        isServiceValid &&
        isMessageValid &&
        isConsentValid;

    if (!isFormValid) {
        return;
    }

    // // Получаем данные формы до отправки.
    // const formData = new FormData(contactForm);
    // const formDataObject = Object.fromEntries(formData);

    // console.log(formDataObject);

    // sending = true;

    // try {
    //     const result = await sendForm(true);
    //     console.log(result);

    //     // Очищаем форму после успешной отправки.
    //     contactForm.reset();
    //     clearValidation();
    //     updateMessageCounter();
    //     localStorage.removeItem("draft");

    // } catch (error) {
    //     console.log(error.message);

    // } finally {
    //     sending = false;
    // }

    sending = true;

setState("loading", "Отправляем...");

try {
    const result = await sendForm(false);

    // Очищаем форму после успешной отправки.
    contactForm.reset();
    clearValidation();
    updateMessageCounter();
    localStorage.removeItem("draft");

    setState("success", result);

} catch (error) {

    setState("error", error.message);

} finally {

    sending = false;
    sendBtn.disabled = false;
}
});




















// contactForm.addEventListener("submit", function(event) {
//     event.preventDefault();

//     // Проверка имени
//     const isNameValid = validateName(nameInput.value);

//     if (!isNameValid) {
//         showResult(nameInput, nameError, "Введите корректное имя.");
// //        return;
//     }

//     // Проверка Email
//     const isEmailValid = validateEmail(emailInput.value);

//     if (!isEmailValid) {
//         showResult(emailInput, emailError, "Введите корректный Email.");
// //        return;
//     } else {
//         showResult(emailInput, emailError, "");
//     }

//     // Проверка телефона
//     const isPhoneValid = validatePhone(phoneInput.value);

//     if (!isPhoneValid) {
//         showResult(phoneInput, phoneError, "Введите корректный номер телефона.");
// //       return;
//     } else {
//         showResult(phoneInput, phoneError, "");
//     }

// // 13  13   13 ////////////////////////////////////////////
// //////////////////////////////////////////////////////////
// ///////////////////////////////////////////////////////
// // Проверка услуги
// const isServiceValid = validateService(serviceInput.value);

// if (!isServiceValid) {
//     showResult(serviceInput, serviceError, "Выберите услугу.");
// } else {
//     showResult(serviceInput, serviceError, "");
// }

// // Проверка сообщения
// const isMessageValid = validateMessage(messageInput.value);

// if (!isMessageValid) {
//     showResult(messageInput, messageError, "Сообщение должно содержать от 10 до 500 символов.");
// } else {
//     showResult(messageInput, messageError, "");
// }

// // Проверка согласия
// const isConsentValid = validateConsent(consentInput);

// if (!isConsentValid) {
//     showResult(consentInput, consentError, "Необходимо дать согласие.");
// } else {
//     showResult(consentInput, consentError, "");
// }

// // Если хотя бы одна проверка не пройдена, останавливаем отправку
// // if (!isServiceValid || !isMessageValid || !isConsentValid) {
// //     return;
// // }
// // 13 задание 
// const isFormValid =
//     isNameValid &&
//     isEmailValid &&
//     isPhoneValid &&
//     isServiceValid &&
//     isMessageValid &&
//     isConsentValid;

// if (!isFormValid) {
//     return;
// }

// // Получение данных формы
// const formData = new FormData(contactForm);
// const formDataObject = Object.fromEntries(formData);

// console.log(formDataObject);

// // Сообщение об успешной отправке
// alert("Спасибо! Ваша заявка успешно отправлена.");

// // Очистка формы
// contactForm.reset();

// // лаба 14 задание 5 
// localStorage.removeItem("draft");
// updateMessageCounter();

// // Очистка ошибок и стилей
// const inputs = [
//     nameInput,
//     emailInput,
//     phoneInput,
//     serviceInput,
//     messageInput,
//     consentInput
// ];

// inputs.forEach(function(input) {
//     input.classList.remove("valid", "invalid");
//     input.setAttribute("aria-invalid", "false");
// });

// // Очистка текстов ошибок
// const errors = [
//     nameError,
//     emailError,
//     phoneError,
//     serviceError,
//     messageError,
//     consentError
// ];

// errors.forEach(function(error) {
//     error.textContent = "";
// });

// // Обнуление счётчика
// //  messageCounter.textContent = "0 / 500";

// updateMessageCounter();
// });

// Задание 08. Проверка имени

function validateName(name) {
    const trimmedName = name.trim();

    const nameRegex = /^[а-яА-ЯёЁa-zA-Z -]+$/;

    if (trimmedName.length < 2 || trimmedName.length > 50) {
        return false;
    }

    return nameRegex.test(trimmedName);
}

function showResult(input, error, message) {
    error.textContent = message;

    input.classList.toggle("invalid", message !== "");
    input.classList.toggle("valid", message === "");

    input.setAttribute("aria-invalid", message !== "");

    return message === "";
}

const nameInput = document.querySelector("#contact-name");
const nameError = document.querySelector("#name-error");

nameInput.addEventListener("input", function() {
    const isValid = validateName(nameInput.value);

    if (!isValid) {
        showResult(nameInput, nameError, "Введите имя от 2 до 50 символов. Используйте только буквы, пробелы и дефисы.");
    } else {
        showResult(nameInput, nameError, "");
    }
});
// Задание 09. Проверка Email

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailRegex.test(email);
}

const emailInput = document.querySelector("#contact-email");
const emailError = document.querySelector("#email-error");

emailInput.addEventListener("input", function() {
    const isValid = validateEmail(emailInput.value);

    if (!isValid) {
        showResult(emailInput, emailError, "Введите корректный Email.");
    } else {
        showResult(emailInput, emailError, "");
    }
});

// Задание 10. Проверка телефона

function validatePhone(phone) {
    const cleanPhone = phone.trim().replace(/[\s()-]/g, "");

    const phoneRegex = /^\+996\d{9}$/;

    return phoneRegex.test(cleanPhone);
}

const phoneInput = document.querySelector("#contact-phone");
const phoneError = document.querySelector("#phone-error");

phoneInput.addEventListener("input", function() {
    const isValid = validatePhone(phoneInput.value);

    if (!isValid) {
        showResult(phoneInput, phoneError, "Введите корректный номер телефона.");
    } else {
        showResult(phoneInput, phoneError, "");
    }
});
// Задание 11. Маска номера телефона

phoneInput.addEventListener("input", function() {
    let value = phoneInput.value;
    if (value === "" || value === "+") {
    phoneInput.value = value;
    return;
}
    let digits = value.replace(/\D/g, "");

    let countryCode = "";

    if (value.startsWith("+")) {
        countryCode = "+" + digits.slice(0, 3);
        digits = digits.slice(3);
    } else {
        countryCode = "+996";
    }

    digits = digits.slice(0, 9);

    let result = countryCode;

    if (digits.length > 0) {
        result += ` (${digits.slice(0, 3)}`;
    }

    if (digits.length > 3) {
        result += `) ${digits.slice(3, 6)}`;
    }

    if (digits.length > 6) {
        result += `-${digits.slice(6, 9)}`;
    }

    phoneInput.value = result;
});

// Задание 12. Проверка услуги

function validateService(service) {
    return service !== "";
}

const serviceInput = document.querySelector("#contact-service");
const serviceError = document.querySelector("#service-error");

serviceInput.addEventListener("change", function() {
    const isValid = validateService(serviceInput.value);

    if (!isValid) {
        showResult(serviceInput, serviceError, "Выберите услугу.");
    } else {
        showResult(serviceInput, serviceError, "");
    }
});


// Проверка согласия

const consentInput = document.querySelector("#contact-consent");
const consentError = document.querySelector("#consent-error");

function validateConsent(consent) {
    return consent.checked;
}

consentInput.addEventListener("change", function() {
    const isValid = validateConsent(consentInput);

    if (!isValid) {
        showResult(consentInput, consentError, "Необходимо дать согласие.");
    } else {
        showResult(consentInput, consentError, "");
    }
});

// Задание 14. Автоматический выбор услуги

// const serviceButtons = document.querySelectorAll(".service-button");

// serviceButtons.forEach(function(button) {

//     button.addEventListener("click", function() {

//         const service = button.dataset.service;

//         serviceInput.value = service;

//         document.querySelector("#contact").scrollIntoView({
//             behavior: "smooth"
//         });

//         nameInput.focus();
//     });

// });

const servicesList = document.querySelector("#services-list");

servicesList.addEventListener("click", function(event) {

    const button = event.target.closest(".service-button");

    if (!button) {
        return;
    }

    const service = button.dataset.service;

    serviceInput.value = service;

    document.querySelector("#contact").scrollIntoView({
        behavior: "smooth"
    });

    nameInput.focus();
});

////////////////.............
/////////////////////////////////////
/////////////////////////////////////


/////      LaBA14

// Задание 05. Сохранение черновика

// const messageInput = document.querySelector("#contact-message");
// const messageCounter = document.querySelector("#message-count");

// Восстанавливаем сохранённый текст.
messageInput.value = localStorage.getItem("draft") ?? "";

// Обновляем счётчик.
updateMessageCounter();

// Сохраняем текст при каждом вводе.
messageInput.addEventListener("input", function() {
    localStorage.setItem("draft", messageInput.value);
});


// Задание 06. SessionStorage

const visits = Number(sessionStorage.getItem("visits") ?? 0) + 1;

sessionStorage.setItem("visits", String(visits));

document.querySelector("#session-visits").textContent = visits;