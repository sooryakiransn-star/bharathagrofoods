// Select the menu button and the navigation links
const menuButton = document.querySelector("#menubutton");
const navLinks = document.querySelector("#navlinks");

// When the menu button is clicked, show or hide the links
menuButton.addEventListener("click", function () {
    navLinks.classList.toggle("open");
});