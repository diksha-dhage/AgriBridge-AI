// ===============================
// Search Crop JavaScript
// AgriBridge AI
// ===============================

// Notification Bell

const bell = document.querySelector(".fa-bell");

if (bell) {

    bell.addEventListener("click", () => {

        alert("🔔 You have 3 new notifications.");

    });

}

// ===============================
// Favourite Button
// ===============================

const favButtons = document.querySelectorAll(".fav-btn");

favButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const icon = button.querySelector("i");

        if (icon.classList.contains("fa-regular")) {

            icon.classList.remove("fa-regular");
            icon.classList.add("fa-solid");
            icon.style.color = "#E53935";

        }

        else {

            icon.classList.remove("fa-solid");
            icon.classList.add("fa-regular");
            icon.style.color = "#777";

        }

    });

});

// ===============================
// Search Crop
// ===============================

const searchBox = document.getElementById("searchBox");

const cropCards = document.querySelectorAll(".crop");