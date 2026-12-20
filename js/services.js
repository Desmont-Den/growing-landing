
let services = [];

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

function renderServices() {
    const servicesList = document.querySelector("#services-list");

    if (!servicesList) {
        return;
    }

    servicesList.textContent = "";

    services.forEach(function(service, index) {
        servicesList.appendChild(createServiceCard(service, index));
    });
}

export function setServices(data) {
    services = data;
    renderServices();
}
