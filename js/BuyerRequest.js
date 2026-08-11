// Buyer Request JavaScript

const requests = document.querySelectorAll(".request-card");
const tabs = document.querySelectorAll(".tabs span");


// Accept / Reject buttons
requests.forEach(function(request) {

    const acceptBtn = request.querySelector(".accept");
    const rejectBtn = request.querySelector(".reject");
    const status = request.querySelector(".status");

    if (acceptBtn) {
        acceptBtn.addEventListener("click", function() {

            status.innerText = "Accepted";
            status.className = "status accepted";

            acceptBtn.style.display = "none";

            if (rejectBtn) {
                rejectBtn.style.display = "none";
            }

            alert("Buyer request accepted!");
        });
    }


    if (rejectBtn) {
        rejectBtn.addEventListener("click", function() {

            status.innerText = "Rejected";
            status.className = "status rejected";

            rejectBtn.style.display = "none";

            if (acceptBtn) {
                acceptBtn.style.display = "none";
            }

            alert("Buyer request rejected!");
        });
    }

});


// Tabs
tabs.forEach(function(tab) {

    tab.addEventListener("click", function() {

        tabs.forEach(function(item) {
            item.classList.remove("active-tab");
        });

        tab.classList.add("active-tab");

        const selected = tab.innerText.split(" ")[0].toLowerCase();

        requests.forEach(function(request) {

            const status = request.querySelector(".status");

            if (selected === "all") {
                request.style.display = "block";
            }

            else if (selected === "pending") {

                if (status.innerText.toLowerCase() === "pending") {
                    request.style.display = "block";
                } else {
                    request.style.display = "none";
                }

            }

            else if (selected === "accepted") {

                if (status.innerText.toLowerCase() === "accepted") {
                    request.style.display = "block";
                } else {
                    request.style.display = "none";
                }

            }

            else if (selected === "rejected") {

                if (status.innerText.toLowerCase() === "rejected") {
                    request.style.display = "block";
                } else {
                    request.style.display = "none";
                }

            }

        });

    });

});