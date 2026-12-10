console.log("Лабораторная работа №8 + №10");

// ==================================================
// ДАННЫЕ ПРОЕКТА — сохраняем объект из лабораторной №8
// ==================================================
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

    skills: ["HTML", "CSS", "JavaScript", "Git", "Figma"],

    services: [
        {
            icon: "◈",
            title: "Лендинги",
            description: "Современные одностраничные сайты с понятной структурой."
        },
        {
            icon: "▦",
            title: "Адаптивная вёрстка",
            description: "Аккуратные интерфейсы для телефона, планшета и компьютера."
        },
        {
            icon: "⌘",
            title: "Интерактивность",
            description: "Кнопки, формы и динамические элементы — скоро на JavaScript."
        }
    ]
};

// ==================================================
// ЧАСТЬ ЛАБОРАТОРНОЙ №8 — объект, свойства и массивы
// ==================================================
const mmm = "name";

developer.mmm = "name";

console.log("Имя через квадратные скобки:", developer[mmm]);

for (let i = 0; i < developer.skills.length; i++) {
    console.log(developer.skills[i]);
}

let oldSkill = developer.skills[2];

developer.skills[2] = "TypeScript";
developer.skills.push("React");

console.log("Новая длина массива:", developer.skills.length);
console.log("Добавленный элемент:", developer.skills[developer.skills.length - 1]);

let removedSkill = developer.skills.pop();

console.log("Удалённый навык:", removedSkill);
console.log("Навыки после изменений:", developer.skills);

let i = 0;

while (i < developer.skills.length) {
    console.log(developer.skills[i]);
    i++;
}

for (const skill of developer.skills) {
    console.log(skill);
}

console.log("Имя:", developer.name);
console.log("Профессия:", developer.position);
console.log("Тип имени:", typeof developer.name);
console.log("Тип возраста:", typeof developer.age);
console.log("Тип количества проектов:", typeof developer.projectCount);
console.log("Тип статуса:", typeof developer.isAvailable);

console.log("Email:", developer.contacts.email);
console.log("Телефон:", developer.contacts.phone);
console.log("Город:", developer.contacts.city);

console.log("Имя через запись в скобках:", developer["name"]);
console.log("Город через запись в скобках:", developer["contacts"]["city"]);

console.log("Прежняя профессия:", developer.position);

developer.position = "JavaScript Developer";

console.log("Новая профессия:", developer.position);
console.log("Количество проектов:", developer.projectCount);
console.log("Месяцев обучения:", developer.monthsLearning);

developer.status = "Учусь и работаю";
developer.contacts.telegram = "@student_demo";

console.log("Статус:", developer.status);
console.log("Telegram:", developer.contacts.telegram);

console.log("Есть portfolioUrl:", "portfolioUrl" in developer);
console.log("Есть contacts:", "contacts" in developer);
console.log("Есть email в contacts:", "email" in developer.contacts);

developer.middleName = undefined;
developer.contacts.telegram = null;

console.log("Есть middleName:", "middleName" in developer);
console.log("middleName равен undefined:", developer.middleName === undefined);
console.log("Есть telegram:", "telegram" in developer.contacts);
console.log("telegram равен null:", developer.contacts.telegram === null);

developer.tempNote = "Временная заметка";
delete developer.tempNote;

console.log("Есть tempNote:", "tempNote" in developer);
console.log("Значение tempNote:", developer.tempNote);


// ==================================================
// ЗАДАНИЯ 1–5. Основы функций
// ==================================================

// Задание 1. Function Declaration без параметров
function sayHello() {
    console.log("Привет, Growing Landing!");
}

sayHello();
sayHello();


// Задание 2. Параметр name и аргументы при вызове
function greet(name) {
    console.log("Привет, " + name + "!");
}

greet("Айбек");
greet("Алина");


// Задание 3. Функция возвращает стоимость
function calculateTotal(price, quantity) {
    return price * quantity;
}

const total = calculateTotal(500, 3);

console.log("Стоимость:", total);


// Задание 4. Функция возвращает цену после скидки
function calculateDiscount(price, percent) {
    return price - price * percent / 100;
}

const finalPrice = calculateDiscount(1000, 15);

console.log("Цена со скидкой:", finalPrice);


// Задание 5. console.log показывает значение,
// return возвращает его из функции
function printNumber() {
    console.log(10);
}

function returnNumber() {
    return 10;
}

const a = printNumber();
const b = returnNumber();

console.log("Результат printNumber():", a);
console.log("Результат returnNumber():", b);


// ==================================================
// ЗАДАНИЯ 6–9. Область видимости и функции
// ==================================================

// Задание 6. info — локальная переменная функции
function getDeveloperInfo() {
    const info = "Имя разработчика: " + developer.name;
    return info;
}

console.log(getDeveloperInfo());


// Задание 7. Function Expression
const getProjectCount = function () {
    return developer.projectCount;
};

console.log("Количество проектов через функцию:", getProjectCount());


// Задание 8. Arrow Function
const getExperience = () => developer.monthsLearning;

console.log("Месяцев обучения:", getExperience());


// Задание 9. Три способа объявления функции
function first() {
    return "JavaScript";
}

const second = function () {
    return "JavaScript";
};

const third = () => "JavaScript";

console.log(first(), second(), third());


// ==================================================
// ЗАДАНИЕ 10. Передаём массив навыков в функцию
// ==================================================
function showSkills(skills) {
    for (let i = 0; i < skills.length; i++) {
        console.log("Навык:", skills[i]);
    }
}

showSkills(developer.skills);


// ==================================================
// ЗАДАНИЯ 11–12. Создание и вывод бейджей навыков
// ==================================================
function createSkillTag(skill) {
    const span = document.createElement("span");

    span.classList.add("skill");
    span.textContent = skill;

    return span;
}

function renderSkills(skills) {
    const skillsList = document.querySelector("#skills-list");

    if (!skillsList) {
        console.warn("Не найден контейнер #skills-list");
        return;
    }

    skillsList.replaceChildren();

    for (let i = 0; i < skills.length; i++) {
        skillsList.appendChild(createSkillTag(skills[i]));
    }
}


// ==================================================
// ЗАДАНИЕ 13. Создание одной карточки услуги
// ==================================================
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

    article.appendChild(icon);
    article.appendChild(number);
    article.appendChild(title);
    article.appendChild(description);
    article.appendChild(arrow);

    return article;
}


// ==================================================
// ЗАДАНИЕ 14. Вывод карточек услуг
// ==================================================
function renderServices(services) {
    const servicesList = document.querySelector("#services-list");

    if (!servicesList) {
        console.warn("Не найден контейнер #services-list");
        return;
    }

    servicesList.replaceChildren();

    for (let i = 0; i < services.length; i++) {
        servicesList.appendChild(createServiceCard(services[i], i));
    }
}


// ==================================================
// ЗАДАНИЕ 15. Добавляем четвёртую услугу
// ==================================================
developer.services.push({
    icon: "⚙",
    title: "Веб-приложения",
    description: "Разработка интерактивных веб-приложений."
});

// Выводим навыки и четыре услуги
renderSkills(developer.skills);
renderServices(developer.services);

// Меняем название первой услуги
console.log("Первая услуга до изменения:", developer.services[0].title);

developer.services[0].title = "Современные лендинги";

// Повторно выводим карточки
renderServices(developer.services);

console.log("Первая услуга после изменения:", developer.services[0].title);
console.log("Количество услуг:", developer.services.length);


// ==================================================
// ВЫВОД ДАННЫХ НА СТРАНИЦУ
// ==================================================
const developerName = document.querySelector("#developer-name");

if (developerName) {
    developerName.textContent = "Привет! Я " + developer.name + " 👋";
}

const developerCity = document.querySelector("#developer-city");

if (developerCity) {
    developerCity.textContent = "Город: " + developer.contacts.city;
}

const developerEmail = document.querySelector("#developer-email");

if (developerEmail) {
    developerEmail.textContent = "Email: " + developer.contacts.email;
}

const statProjects = document.querySelector("#stat-projects");

if (statProjects) {
    statProjects.textContent = developer.projectCount;
}

const statExperience = document.querySelector("#stat-experience");

if (statExperience) {
    statExperience.textContent = developer.monthsLearning;
}

const statSkills = document.querySelector("#stat-skills");

if (statSkills) {
    statSkills.textContent = developer.skil;
}

const developerStatus = document.querySelector("#developer-status");

if (developerStatus) {
    if (developer.isAvailable === true) {
        developerStatus.textContent = "Открыт к новым проектам";
    } else {
        developerStatus.textContent = "Сейчас не принимаю проекты";
    }
}

console.log("Итоговый объект:", developer);
console.log("Лабораторная работа №8 + №10 завершена");