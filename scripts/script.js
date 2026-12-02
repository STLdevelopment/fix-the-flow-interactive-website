// JS

// Stap 1 - Query selector (Hamburger menu)
let hamburgerMenuKnop = document.querySelector('.menu-icon');
let mobileMenu = document.querySelector('.off-canvas-menu');
let mobileMenuClose = document.querySelector('.off-canvas-menu button')

// Stap 2 - Function (Hamburger menu)
hamburgerMenuKnop.addEventListener('click', function() {
    mobileMenu.classList.add('active');
});

mobileMenuClose.addEventListener('click', function() {
    mobileMenu.classList.remove('active');
})