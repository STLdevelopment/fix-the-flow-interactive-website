// JS

// Stap 1 - Query selector
let hamburgerMenuKnop = document.querySelector('.menu-icon');
let mobileMenu = document.querySelector('.off-canvas-menu');

// Stap 2 - Function
hamburgerMenuKnop.addEventListener('click', function() {
    mobileMenu.classList.toggle('active');
});