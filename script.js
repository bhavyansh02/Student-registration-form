const form = document.getElementById("registrationForm");
const successMessage = document.getElementById("successMessage");

const fields = [
    "fullName",
    "email",
    "mobile",
    "course",
    "password",
    "confirmPassword"
];

// Display errors
function setError(field, message) {
    const input = document.getElementById(field);
    const error = document.getElementById(`${field}Error`);

    input.classList.toggle("invalid", Boolean(message));
    input.setAttribute("aria-invalid", Boolean(message));
    error.textContent = message;
}

// Validate form
function validateForm() {

    let valid = true;

    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const course = document.getElementById("course").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    const gender = document.querySelector('input[name="gender"]:checked');
    const terms = document.getElementById("terms").checked;

    const checks = {

        fullName: name.length >= 2
            ? ""
            : "Please enter your full name (at least 2 characters).",

        email: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)
            ? ""
            : "Please enter a valid email address.",

        mobile: /^[6-9]\d{9}$/.test(mobile)
            ? ""
            : "Enter a valid 10-digit Indian mobile number.",

        course: course
            ? ""
            : "Please select a course.",

        password: password.length >= 8
            ? ""
            : "Password must be at least 8 characters.",

        confirmPassword: confirmPassword && confirmPassword === password
            ? ""
            : "Passwords do not match."
    };

    // Check all fields
    fields.forEach((field) => {

        setError(field, checks[field]);

        if (checks[field]) {
            valid = false;
        }

    });

    // Check gender
    const genderError = document.getElementById("genderError");

    genderError.textContent = gender
        ? ""
        : "Please select your gender.";

    if (!gender) {
        valid = false;
    }

    // Check terms
    const termsError = document.getElementById("termsError");

    termsError.textContent = terms
        ? ""
        : "Please accept the terms to continue.";

    if (!terms) {
        valid = false;
    }

    return valid;
}

// Live validation on input
fields.forEach((field) => {

    document.getElementById(field).addEventListener("input", () => {

        if (document.getElementById(field).classList.contains("invalid")) {
            validateForm();
        }

    });

});

// Gender and terms validation
document.querySelectorAll('input[name="gender"], #terms').forEach((input) => {

    input.addEventListener("change", () => {

        document.getElementById("genderError").textContent =
            document.querySelector('input[name="gender"]:checked')
                ? ""
                : "Please select your gender.";

        document.getElementById("termsError").textContent =
            document.getElementById("terms").checked
                ? ""
                : "Please accept the terms to continue.";

    });

});

// Show and hide passwords
document.querySelectorAll(".toggle-password").forEach((button) => {

    button.addEventListener("click", () => {

        const input = document.getElementById(button.dataset.target);
        const showing = input.type === "text";

        input.type = showing ? "password" : "text";
        button.textContent = showing ? "Show" : "Hide";

        button.setAttribute(
            "aria-label",
            showing ? "Show password" : "Hide password"
        );

    });

});

// Form submission
form.addEventListener("submit", (event) => {

    event.preventDefault();

    if (!validateForm()) {

        const firstInvalid = form.querySelector(".invalid");

        if (firstInvalid) {
            firstInvalid.focus();
        }

        return;
    }

    const studentName = document.getElementById("fullName").value.trim();

    document.getElementById("successText").textContent =
        `Thank you, ${studentName}! Your registration details have been submitted successfully.`;

    form.hidden = true;
    successMessage.hidden = false;

});

// Register another student
document.getElementById("registerAnother").addEventListener("click", () => {

    form.reset();

    fields.forEach((field) => setError(field, ""));

    document.getElementById("genderError").textContent = "";
    document.getElementById("termsError").textContent = "";

    successMessage.hidden = true;
    form.hidden = false;

});