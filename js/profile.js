
const developer = {
    name: "Денис",
    position: "JavaScript Developer",
    projectCount: 12,
    monthsLearning: 2,
    skil: 4,

    isAvailable: true,

    contacts: {
        email: "student@example.com",
        phone: "+996888888888",
        city: "Бишкек"
    },

    skills: ["HTML", "CSS", "TypeScript", "Git", "Figma"]
};

export function initProfile() {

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

    document.querySelector("#developer-status").textContent =
        developer.isAvailable
            ? "Открыт к новым проектам"
            : "Сейчас не принимаю проекты";

    const skillsList = document.querySelector("#skills-list");

    skillsList.replaceChildren();

    for (const skill of developer.skills) {

        const span = document.createElement("span");

        span.classList.add("skill");
        span.textContent = skill;

        skillsList.appendChild(span);
    }
}

