console.log("JavaScript Loaded Successfully!");

// Welcome Message
window.onload =function () {

    window.onload = function () {

    if (localStorage.getItem("darkMode") === "enabled") {
        document.body.classList.add("dark-mode");
    }

};

    // Load Dark Mode if previously enabled
    if (localStorage.getItem("darkMode") === "enabled") {
        document.body.classList.add("dark-mode");
    }
};

// Dark Mode Function
function toggleDarkMode() {
    alert("Button Clicked!");

    document.body.classList.toggle("dark-mode");

    console.log(document.body.className);
}

// Form Validation
const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        const formMessage = document.getElementById("formMessage");

        if (name === "") {
            formMessage.style.color = "red";
            formMessage.innerHTML = "Please enter your name.";
            return;
        }

        if (!email.includes("@")) {
            formMessage.style.color = "red";
            formMessage.innerHTML = "Please enter a valid email.";
            return;
        }

        if (message.length < 10) {
            formMessage.style.color = "red";
            formMessage.innerHTML = "Message must be at least 10 characters.";
            return;
        }

        formMessage.style.color = "green";
        formMessage.innerHTML = "Message sent successfully!";

    });

}