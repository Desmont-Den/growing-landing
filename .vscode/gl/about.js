
console.log("Growing Landing: JavaScript подключён");

// =====================================
// ЗАДАНИЕ 1. Данные обо мне
// =====================================

const name = "Твоё имя";
const profession = "Будущий программист";
const city = "Бишкек";
const age = 17; // Измени на свой возраст
const student = true;
let description = "Я изучаю программирование и веб-разработку.";

document.querySelector("#name").textContent = name;
document.querySelector("#profession").textContent = profession;
document.querySelector("#city").textContent = city;
document.querySelector("#age").textContent = age;
document.querySelector("#student").textContent = student ? "Да" : "Нет";
document.querySelector("#description").textContent = description;

console.log("Имя:", name);
console.log("Профессия:", profession);
console.log("Возраст:", age);
console.log("Студент:", student);


// =====================================
// ЗАДАНИЕ 2. Статистика и вычисления
// =====================================

const projects = 5;
const newProjects = 2;
const months = 5;

const totalProjects = projects + newProjects;
const remainingProjects = totalProjects - newProjects;
const multipliedProjects = projects * months;
const average = totalProjects / months;
const remainder = totalProjects % 2;

console.log("Завершено проектов:", projects);
console.log("Добавлено новых:", newProjects);
console.log("Всего проектов:", totalProjects);
console.log("Вычитание:", remainingProjects);
console.log("Умножение:", multipliedProjects);
console.log("Среднее за", months, "месяцев:", average);
console.log("Остаток от деления:", remainder);

// Последовательное использование операторов присваивания

let counter = projects;
console.log("Начальное значение =", counter); // 5

counter += 2;
console.log("После += 2:", counter); // 7

counter -= 1;
console.log("После -= 1:", counter); // 6

counter++;
console.log("После ++:", counter); // 7

counter--;
console.log("После --:", counter); // 6

// Преобразование типов

const numberString = "5";
const convertedNumber = Number(numberString);
const convertedString = String(projects);

console.log("Number('5') + 2:", convertedNumber + 2); // 7
console.log("String(projects):", convertedString); // "5"

document.querySelector("#projects").textContent =
    "Завершено проектов: " + projects;

document.querySelector("#new-projects").textContent =
    "Новых проектов: " + newProjects;

document.querySelector("#total-projects").textContent =
    "Всего проектов: " + totalProjects;

document.querySelector("#average").textContent =
    "Среднее количество проектов за месяц: " + average;

document.querySelector("#remainder").textContent =
    "Остаток от деления общего числа проектов на 2: " + remainder;

document.querySelector("#conversion").textContent =
    "Number('5') + 2 = " + (convertedNumber + 2);

document.querySelector("#string-conversion").textContent =
    "Число в виде строки: " + convertedString;


// =====================================
// ЗАДАНИЕ 3. Строки и описание профиля
// =====================================

const projectName = "Growing Landing";

console.log("Длина имени:", name.length);
console.log("Название проекта:", projectName.toUpperCase());
console.log("Профессия:", profession.toLowerCase());

// Первое предложение — конкатенация через +

const sentencePlus =
    "Меня зовут " + name + ", я — " + profession + ".";

// Второе предложение — шаблонная строка

const sentenceTemplate =
    `Я живу в городе ${city} и изучаю программирование.`;

document.querySelector("#sentence-plus").textContent = sentencePlus;
document.querySelector("#sentence-template").textContent = sentenceTemplate;

document.querySelector("#project-name").textContent =
    "Название проекта: " + projectName.toUpperCase();

// Читаем текущий текст элемента и затем изменяем его

const titleElement = document.querySelector("#profession-title");

console.log("Текст до изменения:", titleElement.textContent);

titleElement.textContent = "Моя профессия — " + profession;


// =====================================
// ЗАДАНИЕ 4. Проверка типов и диагностика
// =====================================

console.log("typeof имени:", typeof name);       // string
console.log("typeof возраста:", typeof age);     // number
console.log("typeof статуса:", typeof student);  // boolean

console.log("'5' + 2:", "5" + 2); 
// Получается "52", потому что + соединяет строку и число как текст.

console.log('Number("5") + 2:', Number("5") + 2);
// Получается 7, потому что Number преобразует строку в число.

console.log('Number("Привет"):', Number("Привет"));
// NaN означает, что значение не удалось преобразовать в число.
