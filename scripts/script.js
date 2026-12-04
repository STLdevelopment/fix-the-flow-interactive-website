// JS

// Stap 1 - Query selector (Hamburger menu)
let hamburgerMenuKnop = document.querySelector('.menu-icon');
let mobileMenu = document.querySelector('.off-canvas-menu');
let mobileMenuCloseElement = document.querySelector('.close');


// Stap 2 - Function (Hamburger menu)
hamburgerMenuKnop.addEventListener('click', function() {
    mobileMenu.classList.add('active');
});

mobileMenuCloseElement.addEventListener('click', function() {
    mobileMenu.classList.remove('active');
});