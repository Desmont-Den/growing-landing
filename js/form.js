
export function initForm() {
    const contactForm = document.querySelector("#contact-form");

    if (!contactForm) {
        return;
    }

    const nameInput = document.querySelector("#contact-name");
    const emailInput = document.querySelector("#contact-email");
    const phoneInput = document.querySelector("#contact-phone");
    const serviceInput = document.querySelector("#contact-service");
    const messageInput = document.querySelector("#contact-message");
    const consentInput = document.querySelector("#contact-consent");

    const nameError = document.querySelector("#name-error");
    const emailError = document.querySelector("#email-error");
    const phoneError = document.querySelector("#phone-error");
    const serviceError = document.querySelector("#service-error");
    const messageError = document.querySelector("#message-error");
    const consentError = document.querySelector("#consent-error");

    const messageCount = document.querySelector("#message-count");

    const status = document.querySelector("#form-status");
    const spinner = status.querySelector(".spinner");
    const statusText = document.querySelector("#status-text");
    const sendBtn = document.querySelector("#send-btn");

    // Проверка имени
    function validateName(name) {
        const trimmedName = name.trim();
        const nameRegex = /^[а-яА-ЯёЁa-zA-Z -]+$/;

        return trimmedName.length >= 2 &&
               trimmedName.length <= 50 &&
               nameRegex.test(trimmedName);
    }

    // Проверка Email
    function validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Проверка телефона
    function validatePhone(phone) {
        const cleanPhone = phone.trim().replace(/[\s()-]/g, "");
        return /^\+996\d{9}$/.test(cleanPhone);
    }

    // Проверка услуги
    function validateService(service) {
        return service !== "";
    }

    // Проверка сообщения
    function validateMessage(message) {
        const cleanMessage = message.trim();
        return cleanMessage.length >= 10 &&
               cleanMessage.length <= 500;
    }

    // Проверка согласия
    function validateConsent(consent) {
        return consent.checked;
    }

    // Вывод ошибок
    function showResult(input, error, message) {
        error.textContent = message;

        input.classList.toggle("invalid", message !== "");
        input.classList.toggle("valid", message === "");

        input.setAttribute("aria-invalid", String(message !== ""));

        return message === "";
    }

    // Счётчик символов
    function updateMessageCounter() {
        messageCount.textContent = messageInput.value.length;
    }

    // Очистка ошибок
    function clearValidation() {
        const inputs = [
            nameInput,
            emailInput,
            phoneInput,
            serviceInput,
            messageInput,
            consentInput
        ];

        inputs.forEach(function(input) {
            input.classList.remove("valid", "invalid");
            input.setAttribute("aria-invalid", "false");
        });

        const errors = [
            nameError,
            emailError,
            phoneError,
            serviceError,
            messageError,
            consentError
        ];

        errors.forEach(function(error) {
            error.textContent = "";
        });
    }

    // Состояние отправки
    function setState(type, message = "") {
        status.classList.remove("loading", "success", "error");
        status.classList.add(type);

        status.hidden = false;
        spinner.hidden = type !== "loading";
        statusText.textContent = message;

        sendBtn.disabled = type === "loading";
    }

    // Учебная имитация отправки
    function sendForm(success = true) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (success) {
                    resolve("Заявка принята!");
                } else {
                    reject(new Error("Ошибка отправки"));
                }
            }, 2000);
        });
    }

    // Проверка при вводе имени
    nameInput.addEventListener("input", function() {
        const valid = validateName(nameInput.value);

        showResult(
            nameInput,
            nameError,
            valid ? "" : "Введите корректное имя."
        );
    });

    // Проверка Email
    emailInput.addEventListener("input", function() {
        const valid = validateEmail(emailInput.value);

        showResult(
            emailInput,
            emailError,
            valid ? "" : "Введите корректный Email."
        );
    });

    // Проверка телефона
    phoneInput.addEventListener("input", function() {
        const valid = validatePhone(phoneInput.value);

        showResult(
            phoneInput,
            phoneError,
            valid ? "" : "Введите корректный номер телефона."
        );
    });

    // Маска телефона
    phoneInput.addEventListener("input", function() {
        let value = phoneInput.value;

        if (value === "" || value === "+") {
            return;
        }

        let digits = value.replace(/\D/g, "");
        let countryCode = "";

        if (value.startsWith("+")) {
            countryCode = "+" + digits.slice(0, 3);
            digits = digits.slice(3);
        } else {
            countryCode = "+996";
        }

        digits = digits.slice(0, 9);

        let result = countryCode;

        if (digits.length > 0) {
            result += ` (${digits.slice(0, 3)}`;
        }

        if (digits.length > 3) {
            result += `) ${digits.slice(3, 6)}`;
        }

        if (digits.length > 6) {
            result += `-${digits.slice(6, 9)}`;
        }

        phoneInput.value = result;
    });

    // Проверка услуги
    serviceInput.addEventListener("change", function() {
        const valid = validateService(serviceInput.value);

        showResult(
            serviceInput,
            serviceError,
            valid ? "" : "Выберите услугу."
        );
    });

    // Проверка сообщения
    messageInput.addEventListener("input", function() {
        updateMessageCounter();

        localStorage.setItem("draft", messageInput.value);

        const valid = validateMessage(messageInput.value);

        showResult(
            messageInput,
            messageError,
            valid ? "" : "Сообщение должно содержать от 10 до 500 символов."
        );
    });

    // Проверка согласия
    consentInput.addEventListener("change", function() {
        const valid = validateConsent(consentInput);

        showResult(
            consentInput,
            consentError,
            valid ? "" : "Необходимо дать согласие."
        );
    });

    // Автоматический выбор услуги
    const servicesList = document.querySelector("#services-list");

    servicesList.addEventListener("click", function(event) {
        const button = event.target.closest(".service-button");

        if (!button) {
            return;
        }

        serviceInput.value = button.dataset.service;

        document.querySelector("#contact").scrollIntoView({
            behavior: "smooth"
        });

        nameInput.focus();
    });

    // Восстановление черновика
    messageInput.value = localStorage.getItem("draft") ?? "";
    updateMessageCounter();

    // Отправка формы
    let sending = false;

    contactForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        if (sending) {
            return;
        }

        status.hidden = true;

        const isNameValid = validateName(nameInput.value);
        const isEmailValid = validateEmail(emailInput.value);
        const isPhoneValid = validatePhone(phoneInput.value);
        const isServiceValid = validateService(serviceInput.value);
        const isMessageValid = validateMessage(messageInput.value);
        const isConsentValid = validateConsent(consentInput);

        showResult(nameInput, nameError,
            isNameValid ? "" : "Введите корректное имя.");

        showResult(emailInput, emailError,
            isEmailValid ? "" : "Введите корректный Email.");

        showResult(phoneInput, phoneError,
            isPhoneValid ? "" : "Введите корректный номер телефона.");

        showResult(serviceInput, serviceError,
            isServiceValid ? "" : "Выберите услугу.");

        showResult(messageInput, messageError,
            isMessageValid ? "" : "Сообщение должно содержать от 10 до 500 символов.");

        showResult(consentInput, consentError,
            isConsentValid ? "" : "Необходимо дать согласие.");

        const isFormValid =
            isNameValid &&
            isEmailValid &&
            isPhoneValid &&
            isServiceValid &&
            isMessageValid &&
            isConsentValid;

        if (!isFormValid) {
            return;
        }

        sending = true;
        setState("loading", "Отправляем...");

        try {
            const result = await sendForm(false);

            contactForm.reset();
            clearValidation();
            updateMessageCounter();

            localStorage.removeItem("draft");

            setState("success", result);

        } catch (error) {
            setState("error", error.message);

        } finally {
            sending = false;
            sendBtn.disabled = false;
        }
    });
}
