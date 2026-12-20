const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const startButton = document.getElementById("startButton");

menuToggle.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
});

navLinks.addEventListener("click", function (event) {
    if (event.target.tagName === "A") {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    }
});

startButton.addEventListener("click", function () {
    startButton.textContent = "You're on the list ✓";
    startButton.style.background = "#ff7a45";
    startButton.style.color = "#ffffff";
});
