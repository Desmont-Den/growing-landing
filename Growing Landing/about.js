
console.log("Growing Landing: JavaScript подключён");

const name = "Денис";
const profession = "Веб-разработчик";
const city = "Бишкек";
const age = 18;
const student = true;
const teacher = !true;
let description = "Я изучаю программирование и веб-разработку, учусь создавать сайты и хочу развиваться в IT.";

document.getElementById("name").textContent = name;
document.getElementById("profession").textContent = profession;
document.getElementById("city").textContent = city;
document.getElementById("age").textContent = age;
document.getElementById("student").textContent = student ? "Студент" : "Не студент";
document.querySelector("#teacher").textContent = teacher ? "Учитель" : "Не учитель";
document.getElementById("description").textContent = description;

console.log("Имя:", name);
console.log("Профессия:", profession);
console.log("Город:", city);
console.log("Возраст:", age);
console.log("Студент:", student);

const projects = 5;      
const newProjects = 1;  
const months = 2;    

const totalProjects = projects + newProjects;   
const remainingProjects = totalProjects - newProjects;
const multipliedProjects = projects * months;
const average = totalProjects / months;    
const remainder = totalProjects % 2;

console.log("Завершено проектов:", projects);
console.log("Добавлено новых:", newProjects);
console.log("Всего проектов:", totalProjects);
console.log("Завершённые проекты после вычитания новых:", remainingProjects);
console.log("Проекты × месяцы обучения:", multipliedProjects);
console.log("Среднее количество проектов за", months, "месяцев:", average);
console.log("Остаток от деления общего числа проектов на 2:", remainder);


document.getElementById("total-projects").textContent = totalProjects;
document.getElementById("projects").textContent = projects;
document.getElementById("average").textContent = average;
document.getElementById("months").textContent = months;


let counter = projects;
console.log("Начальное значение =", counter);

counter += 2;
console.log("После += 6:", counter);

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

const projectName = "Growing Landing";

console.log("Длина имени:", name.length);
console.log("Название проекта:", projectName.toUpperCase());
console.log("Профессия:", profession.toLowerCase());

document.getElementById("detail-name").textContent = name;
document.getElementById("detail-profession").textContent = profession;
document.getElementById("detail-city").textContent = city;
document.getElementById("detail-age").textContent = age;
document.getElementById("detail-student").textContent = student ? "Да" : "Нет";
document.getElementById("project-name").textContent = projectName;

const oldTitle = profession;

console.log("Моя будущая профессия:", oldTitle);
console.log("После изменения:", "Программист — " + profession);

console.log("typeof имени:", typeof name);      
console.log("typeof возраста:", typeof age);    
console.log("typeof статуса:", typeof student); 

console.log("'5' + 2:", "5" + 2);

console.log('Number("5") + 2:', Number("5") + 2);

console.log('Number("Привет"):', Number("Привет"));


let developerStatus;

if (projects === 0) {
    developerStatus = "Новичок";
} else if (projects >= 1 && projects <= 4) {
    developerStatus = "Начинающий разработчик";
} else {
    developerStatus = "Опытный разработчик"
}

let ageStatus;

if (age >= 18) {
    ageStatus = "Совершеннолетний"
} else {
    ageStatus = "Несовершеннолетний"
}

document.querySelector("#developer-status").textContent = developerStatus;
document.querySelector("#age-status").textContent = ageStatus;

const accessAge = age;
const isStudent = student;
const isTeacher = false;
const isBlocked = false;
const basePrice = 1000;

const hasAccess =
    accessAge >= 18 &&
    (isStudent || isTeacher) &&
    !isBlocked;

let finalPrice = basePrice;
let accessMessage;

if (hasAccess) {
    accessMessage = "Доступ разрешён";

    if (isStudent) {
        finalPrice = basePrice * 0.8;
    }
} else {
    accessMessage = "Доступ запрещён";
}

finalPrice = Math.max(0, finalPrice);

document.querySelector("#access-status").textContent =
    accessMessage;

document.querySelector("#final-price").textContent =
    finalPrice + " сом";


const categorySelect =
    document.querySelector("#project-category");

const categoryResult =
    document.querySelector("#category-result");

const categoryDescription =
    document.querySelector("#category-description");


    const selectedCategory = categorySelect.value;
    const selectedText =
        categorySelect.options[categorySelect.selectedIndex].text;
    let categoryInfo;

    switch (selectedCategory) {
        case "web":
            categoryInfo = "Проект для браузера";
            break;

        case "mobile":
            categoryInfo = "Приложение для телефона";
            break;

        case "game":
            categoryInfo = "Игровой проект";
            break;

        case "other":
            categoryInfo = "Другой тип проекта";
            break;

        default:
            categoryInfo = "Неизвестная категория";
    }

    categoryResult.textContent = selectedText;
    categoryDescription.textContent = categoryInfo;

const isCompleted = true;

const completionStatus = isCompleted
    ? "Завершён"
    : "В разработке";

document.querySelector("#completion-status").textContent = completionStatus;

console.log("Статус разработчика:", developerStatus);
console.log("Возрастная категория:", ageStatus);
console.log("Доступ:", accessMessage);
console.log("Стоимость:", finalPrice);
console.log("Статус проекта:", completionStatus);