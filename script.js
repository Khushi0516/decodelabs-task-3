const tripForm = document.getElementById("tripForm");
const userName = document.getElementById("userName");
const favoritePlace = document.getElementById("favoritePlace");
const dynamicMessage = document.getElementById("dynamicMessage");
const navLinks = document.getElementById("navLinks");
const cards = document.querySelectorAll(".card");

function showWelcome() {
    dynamicMessage.textContent = "Welcome to your travel guide 🌍 Discover top tourist destinations and plan your next journey!🌴✨";    dynamicMessage.classList.remove("error-message");
    dynamicMessage.classList.add("success-message");
}

function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
}

function toggleMenu() {
    navLinks.classList.toggle("show");
}

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
    });
});

window.addEventListener("load", () => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
    }
});

tripForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const nameValue = userName.value.trim();
    const placeValue = favoritePlace.value.trim().toLowerCase();

    if (nameValue === "" || placeValue === "") {
        dynamicMessage.textContent = "Please enter valid details.";
        dynamicMessage.classList.remove("success-message");
        dynamicMessage.classList.add("error-message");
        return;
    }

    dynamicMessage.textContent = `Thank you, ${nameValue}! Your favorite place is ${favoritePlace.value.trim()}.`;
    dynamicMessage.classList.remove("error-message");
    dynamicMessage.classList.add("success-message");

    cards.forEach(card => {
        card.classList.remove("highlight-card");

        const cardPlace = card.getAttribute("data-place");
        if (cardPlace === placeValue) {
            card.classList.add("highlight-card");
        }
    });

    userName.value = "";
    favoritePlace.value = "";
});