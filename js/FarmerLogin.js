const loginBtn = document.querySelector(".login-btn");
const email = document.querySelector('input[type="email"]');
const password = document.querySelector('input[type="password"]');

loginBtn.addEventListener("click", function () {

    if (email.value.trim() === "") {
        alert("Enter Email Address");
        email.focus();
        return;
    }

    if (password.value.trim() === "") {
        alert("Enter Password");
        password.focus();
        return;
    }

    if (password.value.length < 6) {
        alert("Password must be at least 6 characters");
        password.focus();
        return;
    }

    alert("Farmer Login Successful");
    // window.location.href = "AdminDashboard.html";
});

document.addEventListener("keydown", function(e){
    if(e.key === "Enter"){
        loginBtn.click();
    }
});