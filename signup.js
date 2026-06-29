// ===============================
// SIGNUP FORM VALIDATION
// ===============================

const form = document.getElementById("signupForm");
const popup = document.getElementById("popup");

// Submit Form
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const firstName = form.querySelectorAll("input")[0].value.trim();
    const lastName = form.querySelectorAll("input")[1].value.trim();
    const mobile = form.querySelectorAll("input")[2].value.trim();
    const email = form.querySelectorAll("input")[3].value.trim();
    const address = form.querySelector("textarea").value.trim();
    const city = form.querySelectorAll("select")[0].value;
    const pincode = form.querySelectorAll("input")[4].value.trim();
    const dob = form.querySelectorAll("input")[5].value;
    const gender = form.querySelectorAll("select")[1].value;

    // Empty Check
    if (
        firstName === "" ||
        lastName === "" ||
        mobile === "" ||
        email === "" ||
        address === "" ||
        city === "" ||
        pincode === "" ||
        dob === "" ||
        gender === ""
    ) {
        alert("Please fill in all fields.");
        return;
    }

    // Mobile Validation
    const mobilePattern = /^[6-9]\d{9}$/;

    if (!mobilePattern.test(mobile)) {
        alert("Please enter a valid 10-digit mobile number.");
        return;
    }

    // Email Validation
    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    // PIN Code Validation
    const pinPattern = /^\d{6}$/;

    if (!pinPattern.test(pincode)) {
        alert("PIN Code must contain exactly 6 digits.");
        return;
    }

    // Age Validation (Must be 10+)
    const birthDate = new Date(dob);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();

    const month = today.getMonth() - birthDate.getMonth();

    if (
        month < 0 ||
        (month === 0 &&
            today.getDate() < birthDate.getDate())
    ) {
        age--;
    }

    if (age < 10) {
        alert("Age must be at least 10 years.");
        return;
    }

    // Show Popup
    popup.classList.add("show");

    // Reset Form
    form.reset();
});


// ===============================
// CLOSE POPUP
// ===============================

function closePopup() {
    popup.classList.remove("show");
}



// ===============================
// ONLY NUMBERS FOR MOBILE
// ===============================

const mobileInput = form.querySelectorAll("input")[2];

mobileInput.addEventListener("input", function () {
    this.value = this.value.replace(/\D/g, "");
});



// ===============================
// ONLY NUMBERS FOR PIN CODE
// ===============================

const pinInput = form.querySelectorAll("input")[4];

pinInput.addEventListener("input", function () {
    this.value = this.value.replace(/\D/g, "");
});



// ===============================
// INPUT ANIMATION
// ===============================

const inputs = document.querySelectorAll(
    ".input-field input, .input-field textarea, .input-field select"
);

inputs.forEach((input) => {

    input.addEventListener("focus", () => {
        input.parentElement.style.transform = "scale(1.02)";
    });

    input.addEventListener("blur", () => {
        input.parentElement.style.transform = "scale(1)";
    });

});



// ===============================
// BUTTON RIPPLE EFFECT
// ===============================

const button = document.querySelector(".signup-btn");

button.addEventListener("click", function (e) {

    const circle = document.createElement("span");

    const diameter = Math.max(
        button.clientWidth,
        button.clientHeight
    );

    const radius = diameter / 2;

    circle.style.width = circle.style.height =
        `${diameter}px`;

    circle.style.left =
        `${e.clientX - button.offsetLeft - radius}px`;

    circle.style.top =
        `${e.clientY - button.offsetTop - radius}px`;

    circle.classList.add("ripple");

    const ripple = button.getElementsByClassName("ripple")[0];

    if (ripple) {
        ripple.remove();
    }

    button.appendChild(circle);

});



// ===============================
// PAGE LOADING ANIMATION
// ===============================

window.addEventListener("load", () => {

    document.body.style.opacity = "1";

});
const gender = document.querySelector('input[name="gender"]:checked');