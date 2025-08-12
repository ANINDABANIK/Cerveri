// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const menuIcon = document.querySelector('.menu-icon');
    const closeIcon = document.querySelector('.close-icon');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            if (menuIcon) menuIcon.style.display = navLinks.classList.contains('active') ? 'none' : 'block';
            if (closeIcon) closeIcon.style.display = navLinks.classList.contains('active') ? 'block' : 'none';
        });
    }

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            if (menuIcon) menuIcon.style.display = 'block';
            if (closeIcon) closeIcon.style.display = 'none';
        });
    });

    // Form submission handling
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Add your login logic here
            console.log('Login form submitted');
        });
    }

    // Sticky header on scroll
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        if (header) {
            header.classList.toggle('sticky', window.scrollY > 0);
        }
    });

    // Certificate verification form handling (for verification.html)
    const certificateForm = document.getElementById('certificateForm');
    if (certificateForm) {
        certificateForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const certificateId = document.getElementById('certificateId').value.trim();
            const resultDiv = document.getElementById('verificationResult');
            const statusText = document.getElementById('verificationStatus');
            const certificateDisplay = document.getElementById('certificateDisplay');

            if (!certificateId) {
                statusText.textContent = 'Please enter a Certificate ID';
                resultDiv.classList.remove('hidden');
                return;
            }

            // Check if certificate exists
            const img = new Image();
            img.onload = function() {
                certificateDisplay.innerHTML = '';
                certificateDisplay.appendChild(img);
                statusText.textContent = 'Verified';
                statusText.className = 'verified';
                resultDiv.classList.remove('hidden');
            };
            img.onerror = function() {
                // Try with JPG extension if PNG not found
                const jpgImg = new Image();
                jpgImg.onload = function() {
                    certificateDisplay.innerHTML = '';
                    certificateDisplay.appendChild(jpgImg);
                    statusText.textContent = 'Verified';
                    statusText.className = 'verified';
                    resultDiv.classList.remove('hidden');
                };
                jpgImg.onerror = function() {
                    certificateDisplay.innerHTML = '';
                    statusText.textContent = 'Not Verified - Certificate not found';
                    statusText.className = 'not-verified';
                    resultDiv.classList.remove('hidden');
                };
                jpgImg.src = `assets/images/certificate/${certificateId}.jpg`;
            };
            img.src = `assets/images/certificate/${certificateId}.png`;
        });
    }
});