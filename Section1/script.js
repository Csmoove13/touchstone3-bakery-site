// North Star Bakery - Favorites Feature

const bakeryProducts = [
    { id: "bread", name: "Artisan Bread" },
    { id: "pastries", name: "Fresh Pastries" },
    { id: "cakes", name: "Custom Cakes" },
    { id: "loaf", name: "Signature Loaf" }
];

const storageKey = "northStarFavorites";

function loadFavorites() {
    try {
        const saved = JSON.parse(localStorage.getItem(storageKey));
        return Array.isArray(saved) ? saved : [];
    } catch (error) {
        return [];
    }
}

let favorites = loadFavorites();

function saveFavorites() {
    localStorage.setItem(storageKey, JSON.stringify(favorites));
}

function toggleFavorite(productId) {
    if (favorites.includes(productId)) {
        favorites = favorites.filter(id => id !== productId);
    } else {
        favorites.push(productId);
    }

    saveFavorites();
    displayFavorites();
}

function displayFavorites() {
    const list = document.getElementById("favorites-list");

    if (!list) return;

    list.innerHTML = "";

    if (favorites.length === 0) {
        const message = document.createElement("li");
        message.textContent = "No favorites selected yet.";
        list.appendChild(message);
    }

    bakeryProducts.forEach(product => {
        if (favorites.includes(product.id)) {
            const item = document.createElement("li");
            item.textContent = product.name;
            list.appendChild(item);
        }
    });

    document.querySelectorAll("[data-favorite]").forEach(button => {
        const selected = favorites.includes(button.dataset.favorite);

        button.textContent = selected
            ? "Remove from Favorites"
            : "Add to Favorites";

        button.setAttribute("aria-pressed", String(selected));
    });
}

function initializeFavorites() {
    document.querySelectorAll("[data-favorite]").forEach(button => {
        button.addEventListener("click", function () {
            toggleFavorite(this.dataset.favorite);
        });
    });

    displayFavorites();
}

document.addEventListener("DOMContentLoaded", initializeFavorites);
// North Star Bakery - Contact Form Validation

function showError(fieldId, message) {
    const errorElement = document.getElementById(fieldId + "-error");

    if (errorElement) {
        errorElement.textContent = message;
    }
}

function validateBakeryForm(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const items = document.getElementById("items").value.trim();
    const pickupDate = document.getElementById("pickup-date").value;
    const requestType = document.getElementById("request-type").value;
    let isValid = true;

    showError("name", "");
    showError("email", "");
    showError("items", "");
    showError("pickup-date", "");
    showError("request-type", "");
    if (name.length < 2) {
        showError("name", "Please enter your name (at least 2 characters).");
        isValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        showError("email", "Please enter a valid email address.");
        isValid = false;
    }

    if (items.length < 10) {
        showError("items", "Please provide at least 10 characters of item details.");
        isValid = false;
    }
    if (!pickupDate) {
        showError("pickup-date", "Please select a pickup date.");
        isValid = false;
    }

    if (!requestType) {
        showError("request-type", "Please select a request type.");
        isValid = false;
    }
    if (isValid) {
        alert("Your request has been validated successfully! This is a demonstration form.");
    }
}

function initializeFormValidation() {
    const form = document.getElementById("bakery-form");

    if (form) {
        form.addEventListener("submit", validateBakeryForm);
    }
}

document.addEventListener("DOMContentLoaded", initializeFormValidation);