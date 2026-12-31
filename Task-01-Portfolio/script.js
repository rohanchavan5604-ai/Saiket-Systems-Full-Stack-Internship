const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name.length < 2) {
        showMessage("Please enter a valid name.", "error");
        return;
    }

    if (!emailPattern.test(email)) {
        showMessage("Please enter a valid email address.", "error");
        return;
    }

    if (message.length < 10) {
        showMessage("Message must contain at least 10 characters.", "error");
        return;
    }

    showMessage("Form validated successfully!", "success");
    contactForm.reset();
});

function showMessage(message, type) {
    formMessage.textContent = message;
    formMessage.style.color = type === "success" ? "#00d4ff" : "#ff6b6b";
}

document.querySelectorAll(".navbar-nav .nav-link").forEach(link => {
    link.addEventListener("click", () => {
        const navbarMenu = document.getElementById("navbarMenu");

        if (navbarMenu.classList.contains("show")) {
            bootstrap.Collapse.getOrCreateInstance(navbarMenu).hide();
        }
    });
});

console.log("Portfolio JavaScript Loaded Successfully!");