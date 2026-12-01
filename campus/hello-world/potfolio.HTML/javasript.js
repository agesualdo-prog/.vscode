const aboutButton = document.querySelector("#aboutButton");
const aboutSection = document.querySelector("#aboutSection");

aboutButton.addEventListener("click", function() {
    aboutSection.hidden = !aboutSection.hidden;
});
const contactForm = document.querySelector("#contactForm");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");
contactForm.addEventListener("submit", function(event) {
    event.preventDefault();
});
if (nameInput.value.trim() === "") {
    nameError.textContent = "Please enter your name.";
}

if (emailInput.value.trim() === "") {
    emailError.textContent = "Please enter your email.";
}

if (messageInput.value.trim() === "") {
    messageError.textContent = "Please enter a message.";
}
nameInput.addEventListener("input", function() {
    nameError.textContent = "";
});

emailInput.addEventListener("input", function() {
    emailError.textContent = "";
});

messageInput.addEventListener("input", function() {
    messageError.textContent = "";
});
const nameError = document.querySelector("#nameError");
const emailError = document.querySelector("#emailError");
const messageError = document.querySelector("#messageError");