const form = document.querySelector("form");
const email = document.querySelector("#email");
const password = document.querySelector("#password");
const confirm = document.querySelector("#confirmPassword");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

  let emailVal = emailRegex.test(email.value);
  console.log(email.value);
  console.log(emailVal);

  let passwordVal = passwordRegex.test(password.value);
  console.log(password.value);
  console.log(passwordVal);

  if (!emailVal) {
    const emailError = document.querySelector(".error");
    emailError.textContent = "Please enter a valid email address";
    emailError.style.display = "initial";
    // setTimeout(() => {
    //   document.querySelector(".error").textContent = "";
    // }, 5000);
  }

  if (!passwordVal) {
    const passError = document.querySelector(".pass-error");
    passError.textContent = "Weak password";
    passError.style.display = "initial";
  }

  if (password.value !== confirm.value) {
    const confirmError = document.querySelector(".confirm");
    confirmError.textContent = "Password does not match";
    confirmError.style.display = "initial";
  }

  alert("Register Successful");
  email.value = "";
  password.value = "";
  confirm.value = "";
});
