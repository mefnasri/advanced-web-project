console.log("Advanced Web Project started!");

const form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();
    document.getElementById("result").textContent =
      "Thank you! Your message has been received.";
    form.reset();
});
