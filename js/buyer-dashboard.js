// =========================
// Buyer Dashboard JavaScript
// =========================

// Notification Bell

const bell = document.querySelector(".fa-bell");

if (bell) {

    bell.addEventListener("click", () => {

        alert("🔔 You have 3 new notifications.");

    });

}

// =========================
// Favourite Button
// =========================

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

            icon.style.color = "#888";

        }

    });

});

// =========================
// Search Crop
// =========================

const search = document.getElementById("searchBox");

const cards = document.querySelectorAll(".crop-card");

search.addEventListener("keyup", () => {

    let value = search.value.toLowerCase();

    cards.forEach((card) => {

        let crop = card.querySelector("h3").innerText.toLowerCase();

        if (crop.includes(value)) {

            card.style.display = "flex";

        }

        else {

            card.style.display = "none";

        }

    });

});

// =========================
// Card Animation
// =========================

cards.forEach((card) => {

    card.addEventListener("mouseenter", () => {

        card.style.transition = ".3s";

        card.style.transform = "translateY(-5px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0px)";

    });

});

console.log("✅ Buyer Dashboard Loaded Successfully");