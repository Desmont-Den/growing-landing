console.log("Growing Landing: JavaScript подключён");

const name = "Денис";
const profession = "Будущий программист";
const city = "Бишкек";
const age = 18;
const student = true;
let description = "Я изучаю программирование и веб-разработку, учусь создавать сайты и хочу развиваться в IT.";

document.querySelector("#name").textContent = name;
document.querySelector("#profession").textContent = profession;
document.querySelector("#city").textContent = city;
document.querySelector("#age").textContent = age;
document.querySelector("#student").textContent = student ? "Студент" : "Не студент";
document.querySelector("#description").textContent = description;

document.querySelector("#detail-name").textContent = name;
document.querySelector("#detail-profession").textContent = profession;
document.querySelector("#detail-city").textContent = city;
document.querySelector("#detail-age").textContent = age + " лет";
document.querySelector("#detail-student").textContent = student ? "Да" : "Нет";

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

document.querySelector("#projects").textContent = projects;
document.querySelector("#new-projects").textContent = "Новых проектов: " + newProjects;
document.querySelector("#total-projects").textContent = totalProjects;
document.querySelector("#average").textContent = average;
document.querySelector("#months").textContent = months;
document.querySelector("#remaining-projects").textContent = "После вычитания новых проектов: " + remainingProjects;
document.querySelector("#multiplication").textContent = "Завершённые проекты × месяцы обучения: " + multipliedProjects;
document.querySelector("#remainder").textContent = "Остаток от деления общего числа проектов на 2: " + remainder;
document.querySelector("#conversion").textContent = "Number('5') + 2 = " + (convertedNumber + 2);
document.querySelector("#string-conversion").textContent = "String(projects) = " + convertedString;

const projectName = "Growing Landing";

console.log("Длина имени:", name.length);
console.log("Название проекта:", projectName.toUpperCase());
console.log("Профессия:", profession.toLowerCase());

const sentencePlus = "Меня зовут " + name + ", я — " + profession + ".";
const sentenceTemplate = `Я живу в городе ${city} и изучаю программирование.`;

document.querySelector("#sentence-plus").textContent = sentencePlus;
document.querySelector("#sentence-template").textContent = sentenceTemplate;
document.querySelector("#project-name").textContent = projectName.toUpperCase();


const titleElement = document.querySelector("#profession-title");
const oldTitle = titleElement.textContent;
console.log("Моя будущая профессия:", oldTitle);
document.querySelector("#text-before-change").textContent = "Моя будущая профессия: " + oldTitle;
titleElement.textContent = "Программист — " + profession;

console.log("typeof имени:", typeof name);      
console.log("typeof возраста:", typeof age);    
console.log("typeof статуса:", typeof student); 

console.log("'5' + 2:", "5" + 2);

console.log('Number("5") + 2:', Number("5") + 2);

console.log('Number("Привет"):', Number("Привет"));

