
import { loadBlog } from "./blog.js";
import { reload } from "./content.js";

import { initProfile } from "./profile.js";
import { initProjects } from "./projects.js";
import { initReviews } from "./reviews.js";

import { initTheme } from "./theme.js";
import { initFAQ } from "./faq.js";
import { initForm } from "./form.js";

// Инициализация модулей
initTheme();
initFAQ();
initForm();
initProjects();
initReviews();
initProfile();

// Независимая загрузка основного содержимого и блога
Promise.allSettled([
    reload(),
    loadBlog()
]);
