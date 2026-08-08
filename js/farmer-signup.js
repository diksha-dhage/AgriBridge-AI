// ==========================================
// FARMER SIGNUP
// AgriBridge AI
// ==========================================


// ==========================================
// PASSWORD SHOW / HIDE
// ==========================================

const passwordInput = document.getElementById("password");

const togglePassword =
    document.getElementById("togglePassword");


togglePassword.addEventListener("click", function () {

    if (passwordInput.type === "password") {

        passwordInput.type = "text";

        togglePassword.classList.remove("fa-eye");

        togglePassword.classList.add("fa-eye-slash");

    } else {

        passwordInput.type = "password";

        togglePassword.classList.remove("fa-eye-slash");

        togglePassword.classList.add("fa-eye");

    }

});


// ==========================================
// CONFIRM PASSWORD SHOW / HIDE
// ==========================================

const confirmPasswordInput =
    document.getElementById("confirmPassword");

const toggleConfirmPassword =
    document.getElementById("toggleConfirmPassword");


toggleConfirmPassword.addEventListener("click", function () {

    if (confirmPasswordInput.type === "password") {

        confirmPasswordInput.type = "text";

        toggleConfirmPassword.classList.remove("fa-eye");

        toggleConfirmPassword.classList.add("fa-eye-slash");

    } else {

        confirmPasswordInput.type = "password";

        toggleConfirmPassword.classList.remove("fa-eye-slash");

        toggleConfirmPassword.classList.add("fa-eye");

    }

});


// ==========================================
// SIGNUP FORM
// ==========================================

const signupForm =
    document.getElementById("farmerSignupForm");


signupForm.addEventListener("submit", function (event) {

    event.preventDefault();


    // Get values

    const fullName =
        document.getElementById("fullName").value.trim();

    const mobile =
        document.getElementById("mobile").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const password =
        document.getElementById("password").value;

    const confirmPassword =
        document.getElementById("confirmPassword").value;

    const city =
        document.getElementById("city").value.trim();

    const state =
        document.getElementById("state").value.trim();


    // ======================================
    // PASSWORD CHECK
    // ======================================

    if (password !== confirmPassword) {

        alert("Password and Confirm Password do not match!");

        return;
    }


    // ======================================
    // MOBILE CHECK
    // ======================================

    if (!/^[0-9]{10}$/.test(mobile)) {

        alert("Please enter a valid 10-digit mobile number.");

        return;
    }


    // ======================================
    // SUCCESS
    // ======================================

    alert("Farmer account created successfully!");


    // Go to login page

    window.location.href = "login.html";

});