// =========================================
// GET ELEMENTS
// =========================================

const loginForm = document.getElementById("loginForm");
const passwordInput = document.getElementById("password");
const passwordToggle = document.getElementById("passwordToggle");
const forgotPassword = document.getElementById("forgotPassword");
const message = document.getElementById("message");


// =========================================
// SHOW / HIDE PASSWORD
// =========================================

passwordToggle.addEventListener("click", () => {

  if (passwordInput.type === "password") {

    passwordInput.type = "text";

    passwordToggle.innerHTML =
      '<i class="fa-regular fa-eye-slash"></i>';

    passwordToggle.setAttribute(
      "aria-label",
      "Hide password"
    );

  } else {

    passwordInput.type = "password";

    passwordToggle.innerHTML =
      '<i class="fa-regular fa-eye"></i>';

    passwordToggle.setAttribute(
      "aria-label",
      "Show password"
    );
  }

});


// =========================================
// LOGIN
// =========================================

loginForm.addEventListener("submit", (event) => {

  // Prevent page refresh
  event.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = passwordInput.value.trim();


  // =========================================
  // VALIDATION
  // =========================================

  if (email === "" || password === "") {

    message.style.color = "#d12f2f";

    message.textContent =
      "Please enter your email and password.";

    return;
  }


  // =========================================
  // LOGIN SUCCESS
  // =========================================

  message.style.color = "#2d8235";

  message.textContent =
    "Login successful!";


  // =========================================
  // OPEN ADMIN DASHBOARD
  // =========================================

  setTimeout(() => {

    window.location.href = "Admin-Dashboard.html";

  }, 500);

});


// =========================================
// FORGOT PASSWORD
// =========================================

forgotPassword.addEventListener("click", () => {

  const email = document.getElementById("email").value.trim();

  if (email === "") {

    message.style.color = "#d12f2f";

    message.textContent =
      "Enter your email address first.";

    document.getElementById("email").focus();

    return;
  }


  message.style.color = "#2d8235";

  message.textContent =
    "Password reset request submitted.";

});