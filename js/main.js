// ================= ELEMENTOS PRINCIPALES =================

const header = document.querySelector(".header");
const menuButton = document.getElementById("menu-button");
const navigation = document.getElementById("navigation");
const navigationLinks = document.querySelectorAll(
    '.navigation a[href^="#"]'
);


// ================= SOMBRA DEL HEADER =================

window.addEventListener("scroll", () => {
    if (window.scrollY > 15) {
        header.style.boxShadow = "0 12px 35px rgba(0, 0, 0, 0.35)";
        header.style.background = "rgba(7, 7, 17, 0.97)";
    } else {
        header.style.boxShadow = "none";
        header.style.background = "rgba(7, 7, 17, 0.90)";
    }
});


// ================= MENÚ MÓVIL =================

function closeMobileMenu() {
    navigation.classList.remove("open");
    document.body.classList.remove("menu-open");

    menuButton.textContent = "☰";
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute(
        "aria-label",
        "Abrir menú de navegación"
    );
}


menuButton.addEventListener("click", () => {
    const menuIsOpen = navigation.classList.toggle("open");

    document.body.classList.toggle("menu-open", menuIsOpen);

    menuButton.textContent = menuIsOpen ? "✕" : "☰";
    menuButton.setAttribute("aria-expanded", String(menuIsOpen));

    menuButton.setAttribute(
        "aria-label",
        menuIsOpen
            ? "Cerrar menú de navegación"
            : "Abrir menú de navegación"
    );
});


navigationLinks.forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
});


// ================= DESPLAZAMIENTO SUAVE =================

const internalLinks = document.querySelectorAll('a[href^="#"]');

internalLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
        const destination = link.getAttribute("href");

        if (destination === "#") {
            return;
        }

        const targetElement = document.querySelector(destination);

        if (targetElement) {
            event.preventDefault();

            targetElement.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});


// ================= ENLACE ACTIVO DEL MENÚ =================

const sections = document.querySelectorAll("main section[id]");

function updateActiveNavigation() {
    let currentSection = "";

    sections.forEach((section) => {
        const sectionTop = section.offsetTop - 140;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }
    });

    navigationLinks.forEach((link) => {
        link.classList.remove("active");

        if (link.getAttribute("href") === `#${currentSection}`) {
            link.classList.add("active");
        }
    });
}

window.addEventListener("scroll", updateActiveNavigation);


// ================= ANIMACIONES AL APARECER =================

const animatedElements = document.querySelectorAll(
    ".category-card, .product-card, .solution-card, " +
    ".section-heading, .contact-information, .contact-form"
);

animatedElements.forEach((element) => {
    element.classList.add("reveal");
});

const animationObserver = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.12
    }
);

animatedElements.forEach((element) => {
    animationObserver.observe(element);
});


// ================= MENSAJE EMERGENTE =================

const toast = document.getElementById("toast");
let toastTimeout;

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("visible");

    clearTimeout(toastTimeout);

    toastTimeout = setTimeout(() => {
        toast.classList.remove("visible");
    }, 3500);
}


// ================= FORMULARIO =================

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const userTypeInput = document.getElementById("user-type");
const subjectInput = document.getElementById("subject");
const messageInput = document.getElementById("message");
const privacyInput = document.getElementById("privacy");
const privacyError = document.getElementById("privacy-error");


function showFieldError(field, message) {
    field.classList.add("invalid");

    const formGroup = field.closest(".form-group");

    if (formGroup) {
        const errorElement = formGroup.querySelector(".error-message");

        if (errorElement) {
            errorElement.textContent = message;
        }
    }
}


function clearFieldError(field) {
    field.classList.remove("invalid");

    const formGroup = field.closest(".form-group");

    if (formGroup) {
        const errorElement = formGroup.querySelector(".error-message");

        if (errorElement) {
            errorElement.textContent = "";
        }
    }
}


function emailIsValid(email) {
    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    return emailPattern.test(email);
}


function validateForm() {
    let formIsValid = true;

    clearFieldError(nameInput);
    clearFieldError(emailInput);
    clearFieldError(userTypeInput);
    clearFieldError(subjectInput);
    clearFieldError(messageInput);

    privacyError.textContent = "";
    formStatus.textContent = "";
    formStatus.className = "form-status";


    if (nameInput.value.trim().length < 3) {
        showFieldError(
            nameInput,
            "Ingresa un nombre de al menos 3 caracteres."
        );

        formIsValid = false;
    }


    if (!emailIsValid(emailInput.value.trim())) {
        showFieldError(
            emailInput,
            "Ingresa un correo electrónico válido."
        );

        formIsValid = false;
    }


    if (userTypeInput.value === "") {
        showFieldError(
            userTypeInput,
            "Selecciona tu tipo de usuario."
        );

        formIsValid = false;
    }


    if (subjectInput.value === "") {
        showFieldError(
            subjectInput,
            "Selecciona el motivo de tu consulta."
        );

        formIsValid = false;
    }


    if (messageInput.value.trim().length < 10) {
        showFieldError(
            messageInput,
            "El mensaje debe tener al menos 10 caracteres."
        );

        formIsValid = false;
    }


    if (!privacyInput.checked) {
        privacyError.textContent =
            "Debes aceptar el tratamiento de tus datos.";

        formIsValid = false;
    }


    return formIsValid;
}


contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!validateForm()) {
        formStatus.textContent =
            "Revisa los campos señalados antes de continuar.";

        showToast("⚠️ Completa correctamente el formulario.");
        return;
    }

    formStatus.textContent =
        "¡Consulta enviada correctamente! Nos comunicaremos contigo pronto.";

    formStatus.classList.add("success");

    showToast("✓ Tu consulta fue enviada correctamente.");

    contactForm.reset();

    setTimeout(() => {
        formStatus.textContent = "";
        formStatus.className = "form-status";
    }, 6000);
});


// ================= LIMPIAR ERRORES AL ESCRIBIR =================

[
    nameInput,
    emailInput,
    userTypeInput,
    subjectInput,
    messageInput
].forEach((field) => {
    const eventType =
        field.tagName === "SELECT" ? "change" : "input";

    field.addEventListener(eventType, () => {
        clearFieldError(field);
    });
});


privacyInput.addEventListener("change", () => {
    if (privacyInput.checked) {
        privacyError.textContent = "";
    }
});


// ================= BOTONES DE PRODUCTOS =================

const productButtons = document.querySelectorAll(
    ".product-button, .category-card a"
);

productButtons.forEach((button) => {
    button.addEventListener("click", () => {
        showToast(
            "🎮 Completa el formulario para recibir información del producto."
        );
    });
});