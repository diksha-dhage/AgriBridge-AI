// =========================================
// GET ELEMENTS
// =========================================

const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");
const navItems = document.querySelectorAll(".nav-item");
const pageTitle = document.getElementById("pageTitle");


// =========================================
// SIDEBAR TOGGLE
// =========================================

menuBtn.addEventListener("click", () => {
  sidebar.classList.toggle("collapsed");
});


// =========================================
// NAVIGATION MENU
// =========================================

navItems.forEach((item) => {

  item.addEventListener("click", () => {

    // Remove active class from every menu item
    navItems.forEach((nav) => {
      nav.classList.remove("active");
    });

    // Add active class to clicked item
    item.classList.add("active");


    // Get page name from data-page
    const page = item.dataset.page;


    // =========================================
    // CHANGE PAGE TITLE
    // =========================================

    if (page === "Dashboard") {

      pageTitle.textContent = "Welcome Back , Admin !";

    } else {

      pageTitle.textContent = page;

    }


    // =========================================
    // MOBILE SIDEBAR
    // =========================================

    if (window.innerWidth <= 760) {

      sidebar.classList.add("collapsed");

    }

  });

});


// =========================================
// OPTIONAL: CLOSE SIDEBAR WITH ESC KEY
// =========================================

document.addEventListener("keydown", (event) => {

  if (event.key === "Escape") {

    sidebar.classList.add("collapsed");

  }

});