function sendRequest() {

    let quantity = document.getElementById("quantity").value;
    let price = document.getElementById("price").value;
    let message = document.getElementById("message").value;

    if (quantity == "" || price == "") {
        alert("Please fill all required fields.");
        return;
    }

    if (quantity <= 0 || price <= 0) {
        alert("Enter a valid quantity and price.");
        return;
    }

    alert("Request Sent Successfully!");

    document.getElementById("quantity").value = "";
    document.getElementById("price").value = "";
    document.getElementById("message").value = "";
}