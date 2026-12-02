
/* =========================================
   CAREPLUS CLINIC SETTINGS
========================================= */

// Change this to the clinic's real WhatsApp number.
// Use country code without the + sign.
const clinicWhatsApp = "254700000000";

// Change this to the clinic's real location.
const clinicLocation = "Nairobi, Kenya";


/* =========================================
   WHATSAPP APPOINTMENT BOOKING
========================================= */

function bookAppointment(message = "Hello CarePlus Clinic, I would like to book a medical appointment. Please assist me.") {

    const encodedMessage = encodeURIComponent(message);

    const whatsappURL = `https://wa.me/${clinicWhatsApp}?text=${encodedMessage}`;

    window.open(whatsappURL, "_blank");
}


// General booking buttons on all pages
const bookingButtons = [
    "nav-booking",
    "hero-booking",
    "contact-booking"
];

bookingButtons.forEach(function (buttonId) {

    const button = document.getElementById(buttonId);

    if (button) {

        button.addEventListener("click", function (event) {

            event.preventDefault();

            bookAppointment();

        });

    }

});


/* =========================================
   SERVICE BOOKING
========================================= */

// Each service button sends the service name
// to WhatsApp automatically.

document.querySelectorAll(".service-booking").forEach(function (button) {

    button.addEventListener("click", function (event) {

        event.preventDefault();

        const serviceCard = button.closest(".service-card");

        const serviceName = serviceCard
            ? serviceCard.querySelector("h3")?.textContent.trim()
            : "a medical service";

        const message = `Hello CarePlus Clinic, I would like to book an appointment for ${serviceName}. Please assist me.`;

        bookAppointment(message);

    });

});


/* =========================================
   MOBILE MENU
========================================= */

const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");

if (menuToggle && navbar) {

    menuToggle.addEventListener("click", function () {

        navbar.classList.toggle("active");

        const isOpen = navbar.classList.contains("active");

        menuToggle.textContent = isOpen ? "✕" : "☰";

        menuToggle.setAttribute("aria-expanded", isOpen);

    });


    // Close the menu after clicking a link

    navbar.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navbar.classList.remove("active");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}


/* =========================================
   GOOGLE MAPS
========================================= */

const mapLink = document.getElementById("map-link");

if (mapLink) {

    mapLink.addEventListener("click", function (event) {

        event.preventDefault();

        const mapURL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(clinicLocation)}`;

        window.open(mapURL, "_blank");

    });

}


/* =========================================
   AUTOMATIC COPYRIGHT YEAR
========================================= */

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}
