const form = document.querySelector("form");

form.style.display = "flex";
form.style.flexDirection = "column";
form.style.gap = "10px";
form.style.padding = "20px";
form.style.backgroundColor = "#f5f9fb";
form.style.border = "1px solid #d5e2e9";
form.style.borderRadius = "8px";

form.querySelectorAll("input, textarea").forEach((field) => {
    field.style.padding = "10px";
    field.style.border = "1px solid #b8cbd6";
    field.style.borderRadius = "5px";
});

const button = form.querySelector("button");
button.style.padding = "10px";
button.style.backgroundColor = "#24627b";
button.style.color = "white";
button.style.border = "none";
button.style.borderRadius = "5px";
button.style.cursor = "pointer";

form.noValidate = true;
const fields = form.querySelectorAll("input, textarea");
const errors = {};

fields.forEach((field) => {
    const error = document.createElement("small");
    error.id = `${field.id}-error`;
    error.style.color = "#b42318";
    field.insertAdjacentElement("afterend", error);
    field.setAttribute("aria-describedby", error.id);
    errors[field.id] = error;

    field.addEventListener("input", () => validateField(field));
    field.addEventListener("blur", () => validateField(field));
});

function validateField(field) {
    const value = field.value.trim();
    let message = "";

    if (!value) {
        message = `Please enter your ${field.id === "message" ? "message" : field.id}.`;
    } else if (field.type === "email" && !field.checkValidity()) {
        message = "Please enter a valid email address.";
    } else if (field.id === "phone") {
        const digits = value.replace(/\D/g, "").length;
        if (digits < 7 || digits > 15) {
            message = "Enter a valid phone number.";
        }
    }

    errors[field.id].textContent = message;
    field.style.borderColor = message ? "#b42318" : "#b8cbd6";
    return !message;
}

form.addEventListener("submit", (event) => {
    const firstError = Array.from(fields).find((field) => !validateField(field));
    if (firstError) {
        event.preventDefault();
        firstError.focus();
    }
});