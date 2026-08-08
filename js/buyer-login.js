// ==========================================
// Buyer Login JavaScript
// AgriBridge AI
// ==========================================

// Show / Hide Password

const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", function () {

    if (password.type === "password") {

        password.type = "text";

        togglePassword.classList.remove("fa-eye");
        togglePassword.classList.add("fa-eye-slash");

    } else {

        password.type = "password";

        togglePassword.classList.remove("fa-eye-slash");
        togglePassword.classList.add("fa-eye");

    }

});

// ==========================================
// Login Form Validation
// ==========================================

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const pass = document.getElementById("password").value.trim();

    if (email === "" || pass === "") {

        alert("Please fill all the fields!");
        return;

    }

    alert("Login Successful!");

    // Redirect to Buyer Dashboard

    window.location.href = "buyer-dashboard.html";

});

// ==========================================
// Login as Buyer Button
// ==========================================

const buyerBtn = document.querySelector(".buyer-btn");

buyerBtn.addEventListener("click", function () {

    window.location.href = "buyer-dashboard.html";

});

console.log("Buyer Login Page Loaded Successfully");