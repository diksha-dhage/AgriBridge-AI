// Accept Button

const acceptButtons = document.querySelectorAll(".accept-btn");

acceptButtons.forEach((button)=>{

button.addEventListener("click",()=>{

const card = button.parentElement;

const status = card.querySelector(".status");

status.innerHTML="Accepted";

status.classList.remove("pending","rejected");

status.classList.add("accepted");

});

});


// Reject Button

const rejectButtons = document.querySelectorAll(".reject-btn");

rejectButtons.forEach((button)=>{

button.addEventListener("click",()=>{

const card = button.parentElement;

const status = card.querySelector(".status");

status.innerHTML="Rejected";

status.classList.remove("pending","accepted");

status.classList.add("rejected");

});

});