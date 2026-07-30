// =====================================
// My Order JavaScript
// AgriBridge AI
// =====================================

// Notification Bell

const bell = document.querySelector(".fa-bell");

if (bell) {

    bell.addEventListener("click", () => {

        alert("🔔 You have 3 new notifications.");

    });

}

// =====================================
// Tabs
// =====================================

const tabs = document.querySelectorAll(".tab");

tabs.forEach((tab) => {

    tab.addEventListener("click", () => {

        tabs.forEach((btn) => {

            btn.classList.remove("active");

        });

        tab.classList.add("active");

    });

});

// =====================================
// View Details Button
// =====================================

const detailButtons = document.querySelectorAll(".details-btn");

detailButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const cropName = button
            .closest(".order-card")
            .querySelector("h3")
            .innerText;

        alert("Opening order details for " + cropName);

        // Future Navigation
        // window.location.href = "order-details.html";

    });

});

// =====================================
// Card Animation
// =====================================

const cards = document.querySelectorAll(".order-card");

cards.forEach((card) => {

    card.addEventListener("mouseenter", () => {

        card.style.transition = ".3s";
        card.style.transform = "translateY(-5px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0px)";

    });

});

console.log("✅ My Order Page Loaded Successfully");