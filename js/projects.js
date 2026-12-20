
let projects = [];

let category = "all";
let technology = "all";
let sortBy = "default";
let limit = 4;
let showFavorites = false;
let query = "";

let favorites = JSON.parse(localStorage.getItem("favorites") ?? "[]");

let projectsList;
let countElement;
let emptyState;
let showMoreButton;
let categoryButtons;
let technologySelect;
let sortSelect;
let searchInput;
let clearSearchButton;
let favoritesButton;

function saveFilters() {
    localStorage.setItem("filters", JSON.stringify({
        category,
        technology,
        sortBy
    }));
}

function restoreFilters() {
    const saved = JSON.parse(localStorage.getItem("filters") ?? "{}");

    category = saved.category ?? category;
    technology = saved.technology ?? technology;
    sortBy = saved.sortBy ?? sortBy;

    categoryButtons.forEach(button => {
        button.classList.toggle(
            "is-selected",
            button.dataset.category === category
        );
    });

    if (technologySelect) technologySelect.value = technology;
    if (sortSelect) sortSelect.value = sortBy;
}

function createProjectCard(project) {
    const card = document.createElement("article");
    card.classList.add("project-card");

    const image = document.createElement("img");
    image.classList.add("project-image");
    image.src = project.image;
    image.alt = project.title;

    const content = document.createElement("div");
    content.classList.add("project-meta");

    const title = document.createElement("h3");
    title.textContent = project.title;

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

    favoriteButton.addEventListener("click", function() {
        if (favorites.includes(project.id)) {
            favorites = favorites.filter(id => id !== project.id);
        } else {
            favorites.push(project.id);
        }

        localStorage.setItem("favorites", JSON.stringify(favorites));
        updateProjects();
    });

    const description = document.createElement("p");
    description.classList.add("project-description");
    description.textContent = project.description;

    const technologies = document.createElement("div");
    technologies.classList.add("project-technologies");

    project.technologies.forEach(tech => {
        const span = document.createElement("span");
        span.classList.add("project-tech");
        span.textContent = tech;
        technologies.appendChild(span);
    });

    const details = document.createElement("div");
    details.classList.add("project-details");

    const rating = document.createElement("span");
    rating.classList.add("project-rating");
    rating.textContent = "★ " + project.rating + " / 5";

    const year = document.createElement("span");
    year.textContent = project.year;

    details.append(rating, year);

    content.append(
        title,
        favoriteButton,
        description,
        technologies,
        details
    );

    card.append(image, content);

    return card;
}

function renderProjects(projectsToRender) {
    if (!projectsList) return;

    projectsList.textContent = "";

    projectsToRender.slice(0, limit).forEach(project => {
        projectsList.appendChild(createProjectCard(project));
    });
}

function filterProjects(list) {
    return list.filter(project => {
        return category === "all" || project.category === category;
    });
}

function filterByTechnology(list) {
    return list.filter(project => {
        return technology === "all" ||
            project.technologies.includes(technology);
    });
}

function searchProjects(list) {
    const searchQuery = query.trim().toLowerCase();

    if (searchQuery === "") return list;

    return list.filter(project => {
        return (
            project.title.toLowerCase().includes(searchQuery) ||
            project.description.toLowerCase().includes(searchQuery) ||
            project.technologies.some(tech =>
                tech.toLowerCase().includes(searchQuery)
            )
        );
    });
}

function sortProjects(list) {
    const sorted = [...list];

    if (sortBy === "title-asc") {
        sorted.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === "title-desc") {
        sorted.sort((a, b) => b.title.localeCompare(a.title));
    } else if (sortBy === "rating") {
        sorted.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "year") {
        sorted.sort((a, b) => b.year - a.year);
    }

    return sorted;
}

function updateCounter(count) {
    if (!countElement) return;

    const displayedCount = Math.min(count, limit);

    countElement.textContent =
        "Найдено: " + count +
        " из " + projects.length +
        " · Показано: " + displayedCount;
}

function updateEmptyState(filteredProjects) {
    if (!emptyState || !showMoreButton) return;

    const noProjects = filteredProjects.length === 0;

    emptyState.classList.toggle("is-empty", noProjects);
    emptyState.hidden = !noProjects;

    showMoreButton.hidden = limit >= filteredProjects.length;
}

function updateProjects() {
    let filteredProjects = searchProjects(projects);

    if (showFavorites) {
        filteredProjects = filteredProjects.filter(project =>
            favorites.includes(project.id)
        );
    }

    filteredProjects = filterProjects(filteredProjects);
    filteredProjects = filterByTechnology(filteredProjects);
    filteredProjects = sortProjects(filteredProjects);

    renderProjects(filteredProjects);
    updateCounter(filteredProjects.length);
    updateEmptyState(filteredProjects);
}

function showMore() {
    limit += 4;
    updateProjects();
}

function debounce(callback, delay = 300) {
    let timeout;

    return function() {
        clearTimeout(timeout);

        timeout = setTimeout(callback, delay);
    };
}

export function setProjects(data) {
    projects = data;
    updateProjects();
}

export function initProjects() {
    projectsList = document.querySelector("#projects-list");
    countElement = document.querySelector("#count");
    emptyState = document.querySelector("#empty-state");
    showMoreButton = document.querySelector("#show-more");

    categoryButtons = document.querySelectorAll(".category");
    technologySelect = document.querySelector("#tech");
    sortSelect = document.querySelector("#sort");

    searchInput = document.querySelector("#project-search");
    clearSearchButton = document.querySelector("#clear-search");
    favoritesButton = document.querySelector("#favorites-filter");

    restoreFilters();

    categoryButtons.forEach(button => {
        button.addEventListener("click", function() {
            category = button.dataset.category;
            limit = 4;

            categoryButtons.forEach(item => {
                item.classList.toggle(
                    "is-selected",
                    item === button
                );
            });

            saveFilters();
            updateProjects();
        });
    });

    technologySelect.addEventListener("change", function() {
        technology = technologySelect.value;
        limit = 4;

        saveFilters();
        updateProjects();
    });

    sortSelect.addEventListener("change", function() {
        sortBy = sortSelect.value;
        limit = 4;

        saveFilters();
        updateProjects();
    });

    showMoreButton.addEventListener("click", showMore);

    favoritesButton.addEventListener("click", function() {
        showFavorites = !showFavorites;

        favoritesButton.classList.toggle("is-selected", showFavorites);

        limit = 4;
        updateProjects();
    });

    const delayedUpdate = debounce(updateProjects, 300);

    searchInput.addEventListener("input", function() {
        query = searchInput.value;
        limit = 4;

        delayedUpdate();
    });

    clearSearchButton.addEventListener("click", function() {
        searchInput.value = "";
        query = "";
        limit = 4;

        updateProjects();
    });
}
