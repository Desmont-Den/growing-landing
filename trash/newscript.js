
console.log("Р›Р°Р±РѕСЂР°С‚РѕСЂРЅР°СЏ СЂР°Р±РѕС‚Р° в„–8");

const developer = {
    name: "Р”РµРЅРёСЃ",
    position: "Р’РµР±-СЂР°Р·СЂР°Р±РѕС‚С‡РёРє",
    age: 18,
    projectCount: 8,
    monthsLearning: 2,
    skil: 4,
    isAvailable: true,
  
    contacts: {
        email: "student@example.com",
        phone: "+996888888888",
        city: "Р‘РёС€РєРµРє"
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
document.querySelector("#skills-count").textContent =
   developer.skills.length;
console.log("РќРѕРІР°СЏ РґР»РёРЅР° РјР°СЃСЃРёРІР°:", developer.skills.length);
console.log("Р”РѕР±Р°РІР»РµРЅРЅС‹Р№ СЌР»РµРјРµРЅС‚:", developer.skills[developer.skills.length - 1]);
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

    span.classList.add("skill"); // coС…СЂР°РЅСЏРµРј РєР»Р°СЃСЃ РІ css
    span.textContent = developer.skills[i];

    skillsList.appendChild(span);
}
// Р—Р°РґР°РЅРёРµ 11. РњР°СЃСЃРёРІ СѓСЃР»СѓРі
developer.services = [
    {
        icon: "в—€",
        title: "Р›РµРЅРґРёРЅРіРё",
        description: "РЎРѕРІСЂРµРјРµРЅРЅС‹Рµ РѕРґРЅРѕСЃС‚СЂР°РЅРёС‡РЅС‹Рµ СЃР°Р№С‚С‹ СЃ РїРѕРЅСЏС‚РЅРѕР№ СЃС‚СЂСѓРєС‚СѓСЂРѕР№."
    },
    {
        icon: "в–¦",
        title: "РђРґР°РїС‚РёРІРЅР°СЏ РІС‘СЂСЃС‚РєР°",
        description: "РђРєРєСѓСЂР°С‚РЅС‹Рµ РёРЅС‚РµСЂС„РµР№СЃС‹ РґР»СЏ С‚РµР»РµС„РѕРЅР°, РїР»Р°РЅС€РµС‚Р° Рё РєРѕРјРїСЊСЋС‚РµСЂР°."
    },
    {
        icon: "вЊ",
        title: "РРЅС‚РµСЂР°РєС‚РёРІРЅРѕСЃС‚СЊ",
        description: "РљРЅРѕРїРєРё, С„РѕСЂРјС‹ Рё РґРёРЅР°РјРёС‡РµСЃРєРёРµ СЌР»РµРјРµРЅС‚С‹ вЂ” СЃРєРѕСЂРѕ РЅР° JavaScript."
    }
];

// // Р—Р°РґР°РЅРёРµ 14. Р”РѕР±Р°РІР»РµРЅРёРµ С‡РµС‚РІС‘СЂС‚РѕР№ СѓСЃР»СѓРіРё
// developer.services.push({
//     icon: "вљ™",
//     title: "Р’РµР±-РїСЂРёР»РѕР¶РµРЅРёСЏ",
//     description: "Р Р°Р·СЂР°Р±РѕС‚РєР° РёРЅС‚РµСЂР°РєС‚РёРІРЅС‹С… РІРµР±-РїСЂРёР»РѕР¶РµРЅРёР№."
// });

// // Р—Р°РґР°РЅРёРµ 13. РЎРѕР·РґР°РЅРёРµ РєР°СЂС‚РѕС‡РµРє СѓСЃР»СѓРі
// const servicesList = document.querySelector("#services-list");

// for (let i = 0; i < developer.services.length; i++) {
//     const service = developer.services[i];

//     // РЎРѕР·РґР°С‘Рј РєР°СЂС‚РѕС‡РєСѓ
//     const article = document.createElement("article");
//     article.classList.add("service-card");

//     // РРєРѕРЅРєР°
//     const icon = document.createElement("span");
//     icon.classList.add("service-icon");
//     icon.textContent = service.icon;

//     // РќРѕРјРµСЂ РєР°СЂС‚РѕС‡РєРё
//     const number = document.createElement("span");
//     number.classList.add("card-number");
//     number.textContent = String(i + 1).padStart(2, "0");

//     // Р—Р°РіРѕР»РѕРІРѕРє
//     const title = document.createElement("h3");
//     title.textContent = service.title;

//     // РћРїРёСЃР°РЅРёРµ
//     const description = document.createElement("p");
//     description.textContent = service.description;

//     // РЎС‚СЂРµР»РєР°
//     const arrow = document.createElement("span");
//     arrow.classList.add("card-arrow");
//     arrow.textContent = "в†—";

//     // Р”РѕР±Р°РІР»СЏРµРј СЌР»РµРјРµРЅС‚С‹ РІ РєР°СЂС‚РѕС‡РєСѓ РїРѕ РїРѕСЂСЏРґРєСѓ
//     article.appendChild(icon);
//     article.appendChild(number);
//     article.appendChild(title);
//     article.appendChild(description);
//     article.appendChild(arrow);

//     // Р”РѕР±Р°РІР»СЏРµРј РєР°СЂС‚РѕС‡РєСѓ РІ РєРѕРЅС‚РµР№РЅРµСЂ
//     servicesList.appendChild(article);
// }
// console.log("РџРµСЂРІР°СЏ СѓСЃР»СѓРіР°:", developer.services[0].title);
// console.log("РљРѕР»РёС‡РµСЃС‚РІРѕ СѓСЃР»СѓРі:", developer.services.length);


// for (let i = 0; i < developer.skills.length; i++) {
//     console.log(developer.skills[i]);
// }
// console.log(developer. skills [0] ) ;
// console.log(developer. skills [1] ) ;
// console. log(developer. skills [2] ) ;

console.log("РРјСЏ:", developer.name);
console.log("РџСЂРѕС„РµСЃСЃРёСЏ:", developer.position);



console.log("РўРёРї РёРјРµРЅРё:", typeof developer.name);
console.log("РўРёРї РІРѕР·СЂР°СЃС‚Р°:", typeof developer.age);
console.log("РўРёРї РєРѕР»РёС‡РµСЃС‚РІР° РїСЂРѕРµРєС‚РѕРІ:", typeof developer.projectCount);
console.log("РўРёРї СЃС‚Р°С‚СѓСЃР°:", typeof developer.isAvailable);


console.log("Email:", developer.contacts.email);
console.log("РўРµР»РµС„РѕРЅ:", developer.contacts.phone);
console.log("Р“РѕСЂРѕРґ:", developer.contacts.city);








console.log("РРјСЏ:", developer["name"]);
console.log("Р“РѕСЂРѕРґ:", developer["contacts"]["city"]);


console.log("РџСЂРµР¶РЅСЏСЏ РїСЂРѕС„РµСЃСЃРёСЏ:", developer.position);

developer["position"] = "JavaScript Developer";

console.log("РќРѕРІР°СЏ РїСЂРѕС„РµСЃСЃРёСЏ:", developer.position);
console.log("РљРѕР»РёС‡РµСЃС‚РІРѕ РїСЂРѕРµРєС‚РѕРІ:", developer.projectCount);
console.log("РњРµСЃСЏС†РµРІ РѕР±СѓС‡РµРЅРёСЏ:", developer.monthsLearning);


developer.status = "РЈС‡СѓСЃСЊ Рё СЂР°Р±РѕС‚Р°СЋ";
developer.contacts["telegram"] = "@student_demo";

console.log("РЎС‚Р°С‚СѓСЃ:", developer.status);
console.log("Telegram:", developer.contacts.telegram);



console.log("Р•СЃС‚СЊ portfolioUrl:", "portfolioUrl" in developer);
console.log("Р•СЃС‚СЊ contacts:", "contacts" in developer);
console.log("Р•СЃС‚СЊ email РІ contacts:", "email" in developer.contacts);


developer.middleName = undefined;
developer.contacts.telegram = null;

console.log("Р•СЃС‚СЊ middleName:", "middleName" in developer);
console.log(
    "middleName СЂР°РІРµРЅ undefined:",
    developer.middleName === undefined
);

console.log("Р•СЃС‚СЊ telegram:", "telegram" in developer.contacts);
console.log(
    "telegram СЂР°РІРµРЅ null:",
    developer.contacts.telegram === null
);


developer.tempNote = "Р’СЂРµРјРµРЅРЅР°СЏ Р·Р°РјРµС‚РєР°";
delete developer.tempNote;

console.log("Р•СЃС‚СЊ tempNote:", "tempNote" in developer);
console.log("Р—РЅР°С‡РµРЅРёРµ tempNote:", developer.tempNote);


document.querySelector("#developer-name").textContent =
    "РџСЂРёРІРµС‚! РЇ " + developer.name + " рџ‘‹";






document.querySelector("#developer-city").textContent =
    "Р“РѕСЂРѕРґ: " + developer.contacts.city;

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
        "РћС‚РєСЂС‹С‚ Рє РЅРѕРІС‹Рј РїСЂРѕРµРєС‚Р°Рј";
} else {
    document.querySelector("#developer-status").textContent =
        "РЎРµР№С‡Р°СЃ РЅРµ РїСЂРёРЅРёРјР°СЋ РїСЂРѕРµРєС‚С‹";
}

console.log("РС‚РѕРіРѕРІС‹Р№ РѕР±СЉРµРєС‚:", developer);
console.log("Р›Р°Р±РѕСЂР°С‚РѕСЂРЅР°СЏ СЂР°Р±РѕС‚Р° в„–8 Р·Р°РІРµСЂС€РµРЅР°");



// Р»Р°Р±РѕСЂР°С‚РѕСЂРЅР°СЏ РЅРѕРјРµСЂ 10 

//1
function sayHello() {
    console.log("РџСЂРёРІРµС‚, Growing Landing!")
}

sayHello();
sayHello();


// 2
function greet(name) {
    console.log(`РџСЂРёРІРµС‚, ${name}!`)
}

greet("РђР№Р±РµРє");
greet("РђР»РёРЅР°");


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


// 5 СЃ СЂРµС‚СѓСЂРЅ Рё Р±РµР·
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


// 6 Р»РѕРє РїРµСЂРµРјРµРЅРЅС‹Рµ 
function getDeveloperInfo() {
    const info = developer.name;
    return info;
}

console.log(getDeveloperInfo());



// 7 С„СѓРЅРєС†РёСЏ СЌРєСЃРїСЂРµС€РёРЅ 
const getProjectCount = function () {
    return developer.projectCount;
}

console.log(getProjectCount());


// 8 СЃС‚СЂРµР»РѕС‡РЅРЅР°СЏ
const getExperience = () => developer.monthsLearning;
console.log(getExperience());


// 9 СЃСЂР°РІРЅРµРЅРёРµ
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
    arrow.textContent = "в†—";

    article.appendChild(icon);
    article.appendChild(number);
    article.appendChild(title);
    article.appendChild(description);
    article.appendChild(arrow);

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
renderServices(developer.services);


//15
developer.services.push({
    icon: "вљ™",
    title: "Р’РµР±-РїСЂРёР»РѕР¶РµРЅРёСЏ",
    description: "Р Р°Р·СЂР°Р±РѕС‚РєР° РёРЅС‚РµСЂР°РєС‚РёРІРЅС‹С… РІРµР±-РїСЂРёР»РѕР¶РµРЅРёР№."
});
renderSkills(developer.skills);
renderServices(developer.services);


// ======================================================
// Р›РђР‘РћР РђРўРћР РќРђРЇ Р РђР‘РћРўРђ в„–11
// РЎРѕР±С‹С‚РёСЏ Рё РёРЅС‚РµСЂР°РєС‚РёРІРЅРѕСЃС‚СЊ РІ JavaScript
// ======================================================

// Р—Р°РґР°РЅРёСЏ 02вЂ“05. РџРµСЂРµРєР»СЋС‡РµРЅРёРµ СЃРІРµС‚Р»РѕР№ Рё С‚С‘РјРЅРѕР№ С‚РµРјС‹.
const themeBtn = document.querySelector("#theme-toggle");

if (themeBtn) {
    themeBtn.addEventListener("click", (event) => {
        console.log(event.type, event.target);

        document.body.classList.toggle("dark");

        const isDark = document.body.classList.contains("dark");

        themeBtn.textContent = isDark ? "вЂ" : "вѕ";
        themeBtn.setAttribute(
            "aria-label",
            isDark ? "Р’РєР»СЋС‡РёС‚СЊ СЃРІРµС‚Р»СѓСЋ С‚РµРјСѓ" : "Р’РєР»СЋС‡РёС‚СЊ С‚С‘РјРЅСѓСЋ С‚РµРјСѓ"
        );
        themeBtn.setAttribute("aria-pressed", String(isDark));
    });
}

// Р—Р°РґР°РЅРёСЏ 06вЂ“10. FAQ-Р°РєРєРѕСЂРґРµРѕРЅ: РѕС‚РєСЂС‹С‚ РјР°РєСЃРёРјСѓРј РѕРґРёРЅ РѕС‚РІРµС‚.
const faqQuestions = document.querySelectorAll(".faq-question");

for (const button of faqQuestions) {
    button.addEventListener("click", () => {
        const currentItem = button.closest(".faq-item");
        const wasActive = currentItem.classList.contains("active");

        // РЎРЅР°С‡Р°Р»Р° Р·Р°РєСЂС‹РІР°РµРј РІСЃРµ РІРѕРїСЂРѕСЃС‹.
        for (const item of document.querySelectorAll(".faq-item")) {
            item.classList.remove("active");

            const itemButton = item.querySelector(".faq-question");
            const answer = item.querySelector(".faq-answer");
            const sign = itemButton.querySelector("span");

            itemButton.setAttribute("aria-expanded", "false");
            if (sign) {
                sign.textContent = "+";
            }
            if (answer) {
                answer.hidden = true;
            }
        }

        // Р•СЃР»Рё РІС‹Р±СЂР°РЅРЅС‹Р№ РІРѕРїСЂРѕСЃ Р±С‹Р» Р·Р°РєСЂС‹С‚, РѕС‚РєСЂС‹РІР°РµРј С‚РѕР»СЊРєРѕ РµРіРѕ.
        if (!wasActive) {
            currentItem.classList.add("active");
            button.setAttribute("aria-expanded", "true");

            const answer = currentItem.querySelector(".faq-answer");
            const sign = button.querySelector("span");

            if (answer) {
                answer.hidden = false;
            }
            if (sign) {
                sign.textContent = "в€’";
            }
        }
    });
}

// РќР°С‡Р°Р»СЊРЅРѕРµ СЃРѕСЃС‚РѕСЏРЅРёРµ FAQ вЂ” РІСЃРµ РѕС‚РІРµС‚С‹ Р·Р°РєСЂС‹С‚С‹.
for (const button of faqQuestions) {
    const answerId = button.getAttribute("aria-controls");
    const answer = document.getElementById(answerId);
    if (answer) {
        answer.hidden = true;
    }
    button.setAttribute("aria-expanded", "false");
    const sign = button.querySelector("span");
    if (sign) {
        sign.textContent = "+";
    }
}

// Р—Р°РґР°РЅРёСЏ 11вЂ“15. РњР°СЃСЃРёРІ СѓС‡РµР±РЅС‹С… РѕС‚Р·С‹РІРѕРІ Рё СЃР»Р°Р№РґРµСЂ.
const reviews = [
    {
        text: "В«РђРєРєСѓСЂР°С‚РЅС‹Р№ Р°РґР°РїС‚РёРІРЅС‹Р№ СЃР°Р№С‚ Рё РїСЂРёСЏС‚РЅС‹Р№ РёРЅС‚РµСЂС„РµР№СЃ. РћС‚Р»РёС‡РЅР°СЏ СѓС‡РµР±РЅР°СЏ СЂР°Р±РѕС‚Р°!В»",
        author: "РђР»РёРЅР° Рњ.",
        rating: 5
    },
    {
        text: "В«РЎС‚СЂСѓРєС‚СѓСЂР° СЃР°Р№С‚Р° РїРѕРЅСЏС‚РЅР°СЏ, Р° СЃС‚СЂР°РЅРёС†С‹ СѓРґРѕР±РЅРѕ РїСЂРѕСЃРјР°С‚СЂРёРІР°С‚СЊ СЃ С‚РµР»РµС„РѕРЅР°.В»",
        author: "РњР°РєСЃРёРј Рљ.",
        rating: 4
    },
    {
        text: "В«Р’РёРґРЅРѕ, С‡С‚Рѕ РїСЂРѕРµРєС‚ РїРѕСЃС‚РµРїРµРЅРЅРѕ СЂР°Р·РІРёРІР°РµС‚СЃСЏ Рё РїРѕР»СѓС‡Р°РµС‚ РЅРѕРІС‹Рµ РІРѕР·РјРѕР¶РЅРѕСЃС‚Рё.В»",
        author: "Р•Р»РµРЅР° РЎ.",
        rating: 5
    }
];

let currentIndex = 0;

const reviewText = document.querySelector("#review-text");
const reviewAuthor = document.querySelector("#review-author");
const reviewStars = document.querySelector(".review-stars");
const reviewCounter = document.querySelector("#review-counter");

function renderSlide() {
    const review = reviews[currentIndex];

    reviewText.textContent = review.text;
    reviewAuthor.textContent = review.author;
    reviewStars.textContent =
        "в…".repeat(review.rating) + "в†".repeat(5 - review.rating);
    reviewStars.setAttribute("aria-label", `РћС†РµРЅРєР°: ${review.rating} РёР· 5`);
    reviewCounter.textContent =
        String(currentIndex + 1).padStart(2, "0") +
        " / " +
        String(reviews.length).padStart(2, "0");
}

function nextSlide() {
    currentIndex = (currentIndex + 1) % reviews.length;
    renderSlide();
}

function prevSlide() {
    currentIndex =
        (currentIndex - 1 + reviews.length) % reviews.length;
    renderSlide();
}

const prevButton = document.querySelector("#prev-review");
const nextButton = document.querySelector("#next-review");

if (prevButton) {
    prevButton.addEventListener("click", prevSlide);
}
if (nextButton) {
    nextButton.addEventListener("click", nextSlide);
}

// РџРѕРєР°Р·С‹РІР°РµРј РїРµСЂРІС‹Р№ РѕС‚Р·С‹РІ СЃСЂР°Р·Сѓ РїРѕСЃР»Рµ Р·Р°РіСЂСѓР·РєРё СЃРєСЂРёРїС‚Р°.
renderSlide();