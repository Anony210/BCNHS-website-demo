// Simple interaction script for mobile menu toggle and smooth behavior logging
document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menuToggle');
    const mainNav = document.querySelector('.main-nav');

    // Toggle Mobile Navigation Menu
    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            mainNav.classList.toggle('active');
        });
    }

    // Interactive greeting console log
    console.log("Padayon! Welcome to the University webpage simulation.");
});