// // Select the form element
// const form = document.querySelector(".contact-form form");

// // Add submit event listener
// form.addEventListener("submit", function(event) {
//   event.preventDefault(); // Prevent page refresh

//   alert("Your form has been submitted!");

//   form.reset(); // Clears all form fields
// });

document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault(); // Stops page from refreshing

    alert("Form submitted successfully!");

    // Optional: Clear the form after submission
    this.reset();
});
