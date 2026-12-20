import { requestJSON } from "./api.js";

// Адреса для загрузки данных
const postsUrl = "https://jsonplaceholder.typicode.com/posts";
const usersUrl = "https://jsonplaceholder.typicode.com/users";

// Массивы публикаций и авторов
let posts = [];
let users = [];

// Количество отображаемых публикаций
let visibleCount = 6;

export async function loadBlog() {
    const blogStatus = document.querySelector("#blog-status");
    const blogRetry = document.querySelector("#blog-retry");

    blogStatus.hidden = false;
    blogStatus.textContent = "Загрузка публикаций...";
    blogRetry.hidden = true;
    try {

        const [loadedPosts, loadedUsers] = await Promise.all([
            requestJSON(postsUrl),
            requestJSON(usersUrl)
        ]);

        // Оставляем только первых трёх авторов
users = loadedUsers.filter(user => user.id <= 3);

// Не более двух публикаций от каждого автора
const authorPostCounts = {};

posts = loadedPosts.filter(function(post) {

    if (post.userId > 3) {
        return false;
    }

    authorPostCounts[post.userId] =
        (authorPostCounts[post.userId] || 0) + 1;

    return authorPostCounts[post.userId] <= 2;
});

        renderBlog();
        renderAuthors();

        blogRetry.hidden = true;

        if (posts.length === 0) {
            blogStatus.hidden = false;
            blogStatus.textContent = "Публикаций пока нет.";
        } else {
            blogStatus.hidden = true;
        }

} catch (error) {

    blogStatus.hidden = false;
    blogStatus.textContent = "Не удалось загрузить публикации.";

    blogRetry.hidden = false;

    document.querySelector("#blog-list").textContent = "";

    console.error("Ошибка загрузки блога:", error);

}
}

function getRussianPost(post) {

const titles = {
    1: "Мой первый проект",
    2: "Идеи для развития",
    11: "Как я изучаю веб-разработку",
    12: "Мои любимые технологии",
    21: "Создание современного сайта",
    22: "Почему важен дизайн"
};

const descriptions = {
    1: "Рассказываю о своём опыте и первых шагах в разработке.",
    2: "Делюсь идеями, которые помогают создавать интересные проекты.",
    11: "Изучение новых технологий помогает мне становиться лучше.",
    12: "HTML, CSS и JavaScript помогают воплощать идеи в жизнь.",
    21: "Хороший сайт должен быть удобным, понятным и быстрым.",
    22: "Продуманный дизайн делает сайт приятным для посетителей."
};

    return {
        title: titles[post.id] || "Заметки о разработке",
        body: descriptions[post.id] || "Небольшая заметка о веб-разработке и обучении."
    };
}

function renderBlog() {

    const blogList = document.querySelector("#blog-list");

    blogList.textContent = "";
    document.querySelector("#blog-more").hidden = true;

    const visiblePosts = posts.slice(0, visibleCount);

    visiblePosts.forEach(function(post) {

        const author = users.find(function(user) {
            return user.id === post.userId;
        });

        const card = document.createElement("article");
        card.className = "blog-card";

        const authorName = document.createElement("span");
        authorName.className = "blog-author";
        authorName.textContent = author ? author.name : "Неизвестный автор";

        const title = document.createElement("h3");
        title.textContent = getRussianPost(post).title;

        const description = document.createElement("p");
        description.textContent = getRussianPost(post).body;

    const commentsButton = document.createElement("button");
    commentsButton.className = "button button-outline";
    commentsButton.textContent = "Читать далее";
    commentsButton.type = "button";

    const commentsContainer = document.createElement("div");
    commentsContainer.className = "blog-comments";

commentsContainer.hidden = true;

commentsButton.addEventListener("click", function() {
    toggleComments(post.id, commentsContainer, commentsButton);
});
card.append(authorName, title, description, commentsContainer, commentsButton);
         blogList.append(card);

    });

    const moreButton = document.querySelector("#blog-more");

    moreButton.hidden = visibleCount >= posts.length;

}

function filterBlog() {

    const searchInput = document.querySelector("#blog-search");
    const authorSelect = document.querySelector("#blog-author");

    const searchText = searchInput.value.toLowerCase();
    const selectedAuthor = authorSelect.value;

    const filteredPosts = posts.filter(function(post) {

        const matchesSearch = post.title.toLowerCase().includes(searchText);

        const matchesAuthor = selectedAuthor === "" ||
            post.userId === Number(selectedAuthor);

        return matchesSearch && matchesAuthor;

    });

    renderFilteredBlog(filteredPosts);

}

function renderFilteredBlog(filteredPosts) {

    const blogList = document.querySelector("#blog-list");

    blogList.textContent = "";

    if (filteredPosts.length === 0) {

    const message = document.createElement("p");

    message.textContent = "Публикации не найдены.";

    blogList.append(message);

    return;

}

    filteredPosts.forEach(function(post) {

        const author = users.find(function(user) {
            return user.id === post.userId;
        });

        const card = document.createElement("article");
        card.className = "blog-card";

        const authorName = document.createElement("span");
        authorName.className = "blog-author";
        authorName.textContent = author ? author.name : "Неизвестный автор";

        const title = document.createElement("h3");
        title.textContent = getRussianPost(post).title;

        const description = document.createElement("p");
        description.textContent = getRussianPost(post).body;

        const commentsButton = document.createElement("button");
        commentsButton.className = "button button-outline";
        commentsButton.textContent = "Читать далее";
        commentsButton.type = "button";

        const commentsContainer = document.createElement("div");
        commentsContainer.className = "blog-comments";
        commentsContainer.hidden = true;

        commentsButton.addEventListener("click", function() {
        toggleComments(post.id, commentsContainer, commentsButton);
});

        card.append(authorName, title, description, commentsContainer, commentsButton);
        blogList.append(card);

    });

}

function renderAuthors() {

    const authorSelect = document.querySelector("#blog-author");

    authorSelect.textContent = "";

    const allOption = document.createElement("option");
    allOption.value = "";
    allOption.textContent = "Все авторы";
    authorSelect.append(allOption);

    users.forEach(function(user) {

        const option = document.createElement("option");

        option.value = user.id;
        option.textContent = user.name;

        authorSelect.append(option);

    });

}





function toggleComments(postId, container, button) {

    const isOpen = container.dataset.open === "true";

    if (isOpen) {
        container.hidden = true;
        container.dataset.open = "false";
        button.textContent = "Читать далее";
    } else {
        container.hidden = false;
        container.dataset.open = "true";
        button.textContent = "Скрыть комментарии";

        if (container.dataset.loaded !== "true") {
            loadComments(postId, container);
        }
    }
}




async function loadComments(postId, container) {

    if (container.dataset.loading === "true") {
    return;
}

container.dataset.loading = "true";

    container.textContent = "Загрузка комментариев...";

    try {

        const comments = await requestJSON(
            "https://jsonplaceholder.typicode.com/posts/" + postId + "/comments"
        );

        container.textContent = "";
        container.dataset.loaded = "true";

        if (comments.length === 0) {
            container.textContent = "Комментариев пока нет.";
            return;
        }

comments.slice(0, 2).forEach(function(comment, index) {

    const commentElement = document.createElement("p");

    const russianComments = [
        "Интересная публикация! Спасибо за полезную информацию.",
        "Отличная мысль! Буду ждать новых материалов."
    ];

    commentElement.textContent =
        "Комментарий " + (index + 1) + ": " + russianComments[index];

    container.append(commentElement);

});

} catch (error) {

    container.textContent = "";

    const errorMessage = document.createElement("p");
    errorMessage.textContent = "Не удалось загрузить комментарии.";

    const retryButton = document.createElement("button");
    retryButton.className = "button button-outline";
    retryButton.textContent = "Повторить";
    retryButton.type = "button";

    retryButton.addEventListener("click", function() {
        loadComments(postId, container);
    });

    container.append(errorMessage, retryButton);

    console.error("Ошибка загрузки комментариев:", error);

}

    finally {
    container.dataset.loading = "false";
}
}

const searchInput = document.querySelector("#blog-search");
const authorSelect = document.querySelector("#blog-author");

searchInput.addEventListener("input", filterBlog);
authorSelect.addEventListener("change", filterBlog);

const moreButton = document.querySelector("#blog-more");

moreButton.addEventListener("click", function() {

    visibleCount += 6;

    renderBlog();

});

const retryButton = document.querySelector("#blog-retry");

retryButton.addEventListener("click", function() {
    loadBlog();
});