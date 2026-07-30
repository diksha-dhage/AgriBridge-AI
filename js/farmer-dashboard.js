// =========================
// Dashboard JavaScript
// =========================

// Notification Bell

const notification = document.querySelector(".notification");

if (notification) {
    notification.addEventListener("click", () => {
        alert("You have 3 new notifications.");
    });
}


// =========================
// Edit Button
// =========================

const editButtons = document.querySelectorAll(".edit-btn");

editButtons.forEach((button) => {

    button.addEventListener("click", () => {

        alert("Edit Crop Feature Coming Soon!");

    });

});


// =========================
// Delete Button
// =========================

const deleteButtons = document.querySelectorAll(".delete-btn");

deleteButtons.forEach((button) => {

    button.addEventListener("click", () => {

        let confirmDelete = confirm("Do you want to delete this crop?");

        if (confirmDelete) {

            button.closest(".crop-card").remove();

        }

    });

});


// =========================
// Accept Button
// =========================

const acceptButtons = document.querySelectorAll(".accept-btn");

acceptButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const status = button
            .closest(".request-action")
            .querySelector("span");

        status.innerHTML = "Accepted";

        status.classList.remove("pending");

        status.classList.add("accepted");

    });

});


// =========================
// Reject Button
// =========================

const rejectButtons = document.querySelectorAll(".reject-btn");

rejectButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const status = button
            .closest(".request-action")
            .querySelector("span");

        status.innerHTML = "Rejected";

        status.classList.remove("pending", "accepted");

        status.style.background = "#E53935";

        status.style.color = "#ffffff";

    });

});


// =========================
// View All Crops
// =========================

const cropButton = document.querySelector(".left-section .view-btn");

if (cropButton) {

    cropButton.addEventListener("click", () => {

        alert("Opening My Crops Page...");

    });

}


// =========================
// View All Requests
// =========================

const requestButton = document.querySelector(".right-section .view-btn");

if (requestButton) {

    requestButton.addEventListener("click", () => {

        alert("Opening Buyer Request Page...");

    });

}

console.log("Dashboard Loaded Successfully ✅");