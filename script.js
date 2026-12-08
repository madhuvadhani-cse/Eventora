
// Welcome message
console.log("Welcome to Eventora!");

// Select event buttons
const eventButtons = document.querySelectorAll(".event-btn");
const eventSelect = document.getElementById("event");

// Select an event automatically
eventButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        eventSelect.value = button.dataset.event;

        document.getElementById("register").scrollIntoView({
            behavior: "smooth"
        });
    });
});

// Registration form
const form = document.getElementById("registrationForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const selectedEvent = eventSelect.value;

    const message = document.getElementById("successMessage");

    message.textContent =
        "Thank you, " + name +
        "! Your registration for " +
        selectedEvent + " is successful!";

    form.reset();
});
