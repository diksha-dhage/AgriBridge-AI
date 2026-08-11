// Edit Button
let editButtons = document.querySelectorAll(".edit");

editButtons.forEach(function(button){
    button.addEventListener("click", function(){
        alert("Edit Crop");
    });
});

// Delete Button
let deleteButtons = document.querySelectorAll(".delete");

deleteButtons.forEach(function(button){
    button.addEventListener("click", function(){

        let answer = confirm("Do you want to delete this crop?");

        if(answer){
            let card = button.closest(".crop-card");
            card.remove();
        }

    });
});

// Add Crop Button
let addButton = document.querySelector(".add-crop");

addButton.addEventListener("click", function(){
    alert("Add New Crop");
});