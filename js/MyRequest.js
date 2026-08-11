function showTab(tab) {
alert(tab);
    let cards = document.querySelectorAll(".card");

    cards.forEach(function(card){

        if(tab === "all"){
            card.style.display = "flex";
        }

        else if(tab === "pending"){
            if(card.classList.contains("pending")){
                card.style.display = "flex";
            }else{
                card.style.display = "none";
            }
        }

        else if(tab === "accepted"){
            if(card.classList.contains("accepted")){
                card.style.display = "flex";
            }else{
                card.style.display = "none";
            }
        }

        else if(tab === "rejected"){
            if(card.classList.contains("rejected")){
                card.style.display = "flex";
            }else{
                card.style.display = "none";
            }
        }

    });

}

// Check JS Connection
alert("MyRequest.js Connected Successfully");