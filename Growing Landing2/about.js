
console.log("Growing Landing: JavaScript подключён");

// 1. Основная информация о разработчике
const name = "Денис";
const profession = "Веб-разработчик";
const city = "Бишкек";
const age = 18;
const student = true;
const teacher = !true;

const description =
    "Я изучаю программирование и веб-разработку, учусь создавать сайты и хочу развиваться в IT.";

// 2. Статистика проектов
const projects = 5;
const newProjects = 1;
const months = 2;

const totalProjects = projects + newProjects;
const remainingProjects = totalProjects - newProjects;
const multipliedProjects = projects * months;
const average = totalProjects / months;
const remainder = totalProjects % 2;

const projectName = "Growing Landing";

// 3. Вывод основной информации на страницу
document.querySelector("#name").textContent = name;
document.querySelector("#profession").textContent = profession;
document.querySelector("#city").textContent = city;
document.querySelector("#age").textContent = age;

document.querySelector("#student").textContent =
    student ? "Студент" : "Не студент";

document.querySelector("#teacher").textContent =
    teacher ? "Учитель" : "Не учитель";

document.querySelector("#student").textContent =
    student ? "Студент" : "Не студент";

document.querySelector("#teacher").textContent =
    teacher ? "Учитель" : "Не учитель";

document.querySelector("#description").textContent = description;

// 4. Статистика
document.querySelector("#total-projects").textContent = totalProjects;
document.querySelector("#projects").textContent = projects;
document.querySelector("#average").textContent = average;
document.querySelector("#months").textContent = months;

// 5. Информация обо мне
document.querySelector("#detail-name").textContent = name;
document.querySelector("#detail-profession").textContent = profession;
document.querySelector("#detail-city").textContent = city;
document.querySelector("#detail-age").textContent = age;

document.querySelector("#detail-student").textContent =
    student ? "Да" : "Нет";

document.querySelector("#detail-teacher").textContent =
    teacher ? "Да" : "Нет";

document.querySelector("#project-name").textContent = projectName;

// 6. Примеры операций для практики
let counter = projects;

console.log("Начальное значение =", counter);

counter += 2;
console.log("После += 2:", counter);

counter -= 1;
console.log("После -= 1:", counter);

counter++;
console.log("После ++:", counter);

counter--;
console.log("После --:", counter);

const numberString = "5";
const convertedNumber = Number(numberString);
const convertedString = String(projects);

console.log("Number('5') + 2:", convertedNumber + 2);
console.log("String(projects):", convertedString);
console.log("Длина имени:", name.length);
console.log("Название проекта:", projectName.toUpperCase());
console.log("Профессия:", profession.toLowerCase());
console.log("typeof имени:", typeof name);
console.log("typeof возраста:", typeof age);
console.log("typeof статуса:", typeof student);
console.log("'5' + 2:", "5" + 2);
console.log('Number("5") + 2:', Number("5") + 2);
console.log('Number("Привет"):', Number("Привет"));

console.log("Завершённые проекты:", remainingProjects);
console.log("Проекты × месяцы обучения:", multipliedProjects);
console.log("Остаток от деления на 2:", remainder);

// 7. Задание: статус разработчика
let developerStatus;

if (projects === 0) {
    developerStatus = "Новичок";
} else if (projects >= 1 && projects <= 4) {
    developerStatus = "Начинающий разработчик";
} else {
    developerStatus = "Опытный разработчик";
}

// Возрастная категория
let ageStatus;

if (age >= 18) {
    ageStatus = "Совершеннолетний";
} else {
    ageStatus = "Несовершеннолетний";
}

document.querySelector("#developer-status").textContent =
    developerStatus;

document.querySelector("#age-status").textContent = ageStatus;
document.querySelector("#status-project-count").textContent = projects;
document.querySelector("#status-months").textContent = months + " мес.";

// 8. Задание: проверка доступа и скидка
const accessAge = age;
const isStudent = student;
const isTeacher = teacher;
const isBlocked = false;
const basePrice = 1000;

const hasAccess =
    accessAge >= 18 &&
    (isStudent || isTeacher) &&
    !isBlocked;

let finalPrice = basePrice;
let accessMessage;
let discountPercent = 0;


if (hasAccess) {
    accessMessage = "Доступ разрешён";

    if (isStudent) {
        discountPercent = 20;
        finalPrice = basePrice * 0.8;
    }
} else {
    accessMessage = "Доступ запрещён";
}

finalPrice = Math.max(0, finalPrice);

document.querySelector("#access-role").textContent =
    isStudent ? "Студент" :
    isTeacher ? "Учитель" : "Пользователь";

document.querySelector("#access-status").textContent = accessMessage;

document.querySelector("#base-price").textContent =
    basePrice + " сом";

document.querySelector("#final-price").textContent =
    finalPrice + " сом";

document.querySelector("#discount-info").textContent =
    hasAccess && discountPercent > 0
        ? "Скидка " + discountPercent + "%"
        : hasAccess
            ? "Скидка не предусмотрена"
            : "Скидка не применяется";

// 9. Задание: категория проекта через switch
const categorySelect = document.querySelector("#project-category");
const categoryResult = document.querySelector("#category-result");
const categoryDescription = document.querySelector("#category-description");

function updateCategory() {
    const selectedCategory = categorySelect.value;

    const selectedText =
        categorySelect.options[categorySelect.selectedIndex].text;

    let categoryInfo;

    switch (selectedCategory) {
        case "web":
            categoryInfo = "Создание сайтов и веб-приложений для браузера.";
            break;

        case "mobile":
            categoryInfo = "Приложение для смартфонов и планшетов.";
            break;

        case "game":
            categoryInfo = "Игровой проект с уровнями и игровыми механиками.";
            break;

        case "other":
            categoryInfo = "Проект другого типа.";
            break;

        default:
            categoryInfo = "Неизвестная категория проекта.";
    }

    categoryResult.textContent = selectedText;
    categoryDescription.textContent = categoryInfo;

    // Записываем выбранную категорию в общую сводку
    document.querySelector("#summary-category").textContent =
        selectedText;

    document.querySelector("#summary-category-description").textContent =
        categoryInfo;
}

// Выполняем функцию один раз при загрузке страницы.
// При выборе другого пункта описание само не меняется.
updateCategory();

// 10. Задание: состояние проекта
const isCompleted = true;

const completionStatus = isCompleted
    ? "Завершён"
    : "В разработке";

document.querySelector("#completion-status").textContent =
    completionStatus;

// 11. Общая сводка в конце страницы
function fillSummary() {
    document.querySelector("#summary-name").textContent = name;
    document.querySelector("#summary-profession").textContent = profession;
    document.querySelector("#summary-city").textContent = city;
    document.querySelector("#summary-age").textContent = age + " лет";

    document.querySelector("#summary-role").textContent =
        student ? "Студент" :
        teacher ? "Учитель" : "Не студент и не учитель";

    document.querySelector("#summary-developer-status").textContent =
        developerStatus;

    document.querySelector("#summary-detail-name").textContent = name;
    document.querySelector("#summary-detail-profession").textContent =
        profession;

    document.querySelector("#summary-detail-city").textContent = city;
    document.querySelector("#summary-detail-age").textContent = age + " лет";

    document.querySelector("#summary-student").textContent =
        student ? "Да" : "Нет";

    document.querySelector("#summary-teacher").textContent =
        teacher ? "Да" : "Нет";

    document.querySelector("#summary-age-status").textContent = ageStatus;
    document.querySelector("#summary-description").textContent = description;

    document.querySelector("#summary-total-projects").textContent =
        totalProjects;

    document.querySelector("#summary-projects").textContent = projects;
    document.querySelector("#summary-average").textContent = average;
    document.querySelector("#summary-months").textContent = months;

    document.querySelector("#summary-project-name").textContent =
        projectName;

    document.querySelector("#summary-completion").textContent =
        completionStatus;

    document.querySelector("#summary-access").textContent = accessMessage;

    document.querySelector("#summary-base-price").textContent =
        basePrice + " сом";

    document.querySelector("#summary-discount").textContent =
        hasAccess && discountPercent > 0
            ? discountPercent + "%"
            : "0%";

    document.querySelector("#summary-final-price").textContent =
        finalPrice + " сом";
}

fillSummary();

// Вывод результатов в консоль
console.log("Статус разработчика:", developerStatus);
console.log("Возрастная категория:", ageStatus);
console.log("Доступ:", accessMessage);
console.log("Стоимость:", finalPrice);
console.log("Категория проекта:", categorySelect.value);
console.log("Статус проекта:", completionStatus);


