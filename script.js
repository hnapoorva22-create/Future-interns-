/* =========================================================
   APOORVA NAGARAJA - PORTFOLIO JAVASCRIPT
========================================================= */


/* ================= MOBILE MENU ================= */

const menuButton = document.getElementById("menu-button");
const navLinks = document.getElementById("nav-links");

menuButton.addEventListener("click", function () {

    navLinks.classList.toggle("active");

});


/* Close mobile menu after clicking a link */

const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

    });

});


/* ================= CONTACT FORM ================= */

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();


    if (name === "" || email === "" || message === "") {

        alert("Please fill in all the fields.");

        return;

    }


    alert(
        "Thank you, " +
        name +
        "! Your message has been received."
    );


    contactForm.reset();

});


/* ================= CURRENT YEAR ================= */

const footerText = document.querySelector(".footer-bottom p");

if (footerText) {

    const currentYear = new Date().getFullYear();

    footerText.innerHTML =
        "© " +
        currentYear +
        " Apoorva Nagaraja. Built with HTML, CSS & JavaScript.";

}