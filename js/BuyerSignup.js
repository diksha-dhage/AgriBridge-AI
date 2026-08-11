const form = document.querySelector("form");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    let inputs = document.querySelectorAll("input");

    for(let i = 0; i < inputs.length; i++) {
        if(inputs[i].value.trim() === "") {
            alert("Please fill all fields");
            return;
        }
    }

    let password = inputs[4].value;
    let confirmPassword = inputs[5].value;

    if(password !== confirmPassword) {
        alert("Password does not match");
        return;
    }

    alert("Buyer Account Created Successfully!");
    form.reset();
});