// ===============================
// Crop Details JavaScript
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
// Chat with Farmer Button
// ===============================

const chatBtn = document.querySelector(".chat-btn");

if (chatBtn) {

    chatBtn.addEventListener("click", () => {

        alert("💬 Chat feature will be available soon.");

    });

}

// ===============================
// Send Request Button
// ===============================

const requestBtn = document.querySelector(".request-btn");

if (requestBtn) {

    requestBtn.addEventListener("click", () => {

        let confirmRequest = confirm("Do you want to send a request to the farmer?");

        if (confirmRequest) {

            alert("✅ Request Sent Successfully!");

        } else {

            alert("❌ Request Cancelled.");

        }

    });

}

// ===============================
// Image Hover Effect
// ===============================

const cropImage = document.querySelector(".crop-banner img");

if (cropImage) {

    cropImage.addEventListener("mouseenter", () => {

        cropImage.style.transition = ".3s";
        cropImage.style.transform = "scale(1.03)";

    });

    cropImage.addEventListener("mouseleave", () => {

        cropImage.style.transform = "scale(1)";

    });

}

// ===============================
// Card Hover Animation
// ===============================

const cards = document.querySelectorAll(".left-details, .right-details");

cards.forEach((card) => {

    card.addEventListener("mouseenter", () => {

        card.style.transition = ".3s";
        card.style.transform = "translateY(-5px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0)";

    });

});

console.log("✅ Crop Details Page Loaded Successfully");