let overlay = document.getElementById("overlay");
function showForm() {
  document.getElementById("myForm").style.display = "flex";
  overlay.classList.add("active");
}

function closeForm() {
  document.getElementById("myForm").style.display = "none";
  overlay.classList.remove("active");
}

function submitForm() {
  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const number = document.getElementById("number");
  const stay = document.getElementById("stay");

  if (
    name.value.trim() === "" ||
    email.value.trim() === "" ||
    number.value.trim() === "" ||
    stay.value.trim() === ""
  ) {
    alert("Please fill all fields");
    return;
  }

  alert("Thank you! Form submitted successfully");

  // Clear form fields
  name.value = "";
  email.value = "";
  number.value = "";
  stay.value = "";

  closeForm();
}