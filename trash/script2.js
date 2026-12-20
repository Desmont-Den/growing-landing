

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

const mmm = "name";

developer.mmm = "name"
developer[mmm] = "name"




for (let i = 0; i < developer.skills.length; i++) {
    console.log(developer.skills[i]);
}
let oldSkill = developer.skills[2];

developer.skills[2] = "TypeScript" ;

developer.skills.push("React");
document.querySelector("#skills-count").textContent =
   developer.skills.length;
console.log("Новая длина массива:", developer.skills.length);
console.log("Добавленный элемент:", developer.skills[developer.skills.length - 1]);
let removedSkill = developer.skills.pop();
document.querySelector("#skills-count").textContent =
   developer.skills.length;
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
];

// Задание 14. Добавление четвёртой услуги
developer.services.push({
    icon: "⚙",
    title: "Веб-приложения",
    description: "Разработка интерактивных веб-приложений."
});

// Задание 13. Создание карточек услуг
const servicesList = document.querySelector("#services-list");

for (let i = 0; i < developer.services.length; i++) {
    const service = developer.services[i];

    // Создаём карточку
    const article = document.createElement("article");
    article.classList.add("service-card");

    // Иконка
    const icon = document.createElement("span");
    icon.classList.add("service-icon");
    icon.textContent = service.icon;

    // Номер карточки
    const number = document.createElement("span");
    number.classList.add("card-number");
    number.textContent = String(i + 1).padStart(2, "0");

    // Заголовок
    const title = document.createElement("h3");
    title.textContent = service.title;

    // Описание
    const description = document.createElement("p");
    description.textContent = service.description;

    // Стрелка
    const arrow = document.createElement("span");
    arrow.classList.add("card-arrow");
    arrow.textContent = "↗";

    // Добавляем элементы в карточку по порядку
    article.appendChild(icon);
    article.appendChild(number);
    article.appendChild(title);
    article.appendChild(description);
    article.appendChild(arrow);

    // Добавляем карточку в контейнер
    servicesList.appendChild(article);
}
console.log("Первая услуга:", developer.services[0].title);
console.log("Количество услуг:", developer.services.length);


for (let i = 0; i < developer.skills.length; i++) {
    console.log(developer.skills[i]);
}
console.log(developer. skills [0] ) ;
console.log(developer. skills [1] ) ;
console. log(developer. skills [2] ) ;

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

