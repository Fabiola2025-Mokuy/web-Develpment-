// --- Part 1 & 2: Simple Functions and Scope ---

// Function to change the color of an element (Part of Functions and DOM)
function changeColor(newColor) {
    const box = document.getElementById("myBox");
    if (box) {
        box.style.backgroundColor = newColor;
    }
}

// Global scope variable
const globalName = "World";

function greet(localName) {
    
    const localGreeting = "Hello, ";
    console.log(localGreeting + localName + "!");
}

greet("Mario");
console.log("Global variable: " + globalName);

// --- Part 3: Logic for the Modal ---

// Gets the modal's HTML elements
const openModalBtn = document.getElementById("openModalBtn");
const closeModalBtn = document.getElementById("closeModalBtn");
const modal = document.getElementById("modal");

// Function to open the modal
function openModal() {
    modal.classList.add("visible");
}

// Function to close the modal
function closeModal() {
    modal.classList.remove("visible");
}

// Adds event listeners
if (openModalBtn) {
    openModalBtn.addEventListener("click", openModal);
}
if (closeModalBtn) {
    closeModalBtn.addEventListener("click", closeModal);
}

window.addEventListener("click", (event) => {
    if (event.target === modal) {
        closeModal();
    }
});