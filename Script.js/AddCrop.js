function submitCrop() {

    let cropName = document.getElementById("cropName").value;
    let category = document.getElementById("category").value;
    let quantity = document.getElementById("quantity").value;
    let price = document.getElementById("price").value;
    let description = document.getElementById("description").value;
    let image = document.getElementById("image").value;

    if (
        cropName == "" ||
        category == "" ||
        quantity == "" ||
        price == "" ||
        description == "" ||
        image == ""
    ) {
        alert("Please fill all the fields.");
        return;
    }

    alert("Crop Added Successfully!");

    // Reset Form
    document.getElementById("cropName").value = "";
    document.getElementById("category").value = "";
    document.getElementById("quantity").value = "";
    document.getElementById("price").value = "";
    document.getElementById("description").value = "";
    document.getElementById("image").value = "";
}