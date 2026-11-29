/* ============================================================
   Petal & Stem - JavaScript
   Two small jobs:
     1. open and close the mobile menu
     2. count items when "Add to cart" is clicked
   ============================================================ */

/* ---------- 1. Mobile menu ---------- */

// Find the hamburger button and the list of links
var menuToggle = document.getElementById("menu-toggle");
var navLinks = document.getElementById("nav-links");

// Each click adds or removes the "open" class.
// style.css shows the menu only when that class is present.
menuToggle.addEventListener("click", function () {
  navLinks.classList.toggle("open");
});

// Close the menu after a link is tapped (mobile only)
navLinks.addEventListener("click", function (event) {
  if (event.target.tagName === "A") {
    navLinks.classList.remove("open");
  }
});

/* ---------- 2. Cart counter ---------- */

var cartCount = 0;                                    // items in the cart
var cartCountLabel = document.getElementById("cart-count");

// Find every "Add to cart" button on the page
var cartButtons = document.querySelectorAll(".add-to-cart");

// Clicking any of them adds 1 to the counter and updates the label
cartButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    cartCount = cartCount + 1;
    cartCountLabel.textContent = cartCount;

    // Little confirmation on the button itself
    button.textContent = "Added!";
    setTimeout(function () {
      button.textContent = "Add to cart";
    }, 1000); // back to normal after 1 second
  });
});
