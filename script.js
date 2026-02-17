// Navbar Scroll Effect
document.addEventListener('DOMContentLoaded', function () {
    const navbar = document.querySelector('.navbar');

    if (navbar) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // Form Validation and Submission Simulation
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (event) {
            event.preventDefault();
            event.stopPropagation();

            if (contactForm.checkValidity()) {
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.textContent;

                submitBtn.textContent = 'Sending...';
                submitBtn.disabled = true;

                // Simulate API call
                setTimeout(() => {
                    alert('Thank you for your message! We will get back to you soon.');
                    contactForm.reset();
                    contactForm.classList.remove('was-validated');
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                }, 1500);
            }

            contactForm.classList.add('was-validated');
        });
    }

    // Availability Feature
    // 1. Show Availability Modal on Load (if present)
    const availabilityModalElement = document.getElementById('availabilityModal');
    if (availabilityModalElement) {
        // Use a small timeout to ensure Bootstrap is fully loaded
        setTimeout(() => {
            const availabilityModal = new bootstrap.Modal(availabilityModalElement);
            availabilityModal.show();
        }, 500);
    }

    // 2. Handle "Check Availability" Buttons
    const checkButtons = document.querySelectorAll('.check-availability-btn');
    checkButtons.forEach(button => {
        button.addEventListener('click', function (e) {
            e.preventDefault();
            alert('It is available!');
        });
    });
});
