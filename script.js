// Main JavaScript functionality
document.addEventListener('DOMContentLoaded', function() {
    // Add any interactive elements here

    // Example: Add click effect to buttons
    const buttons = document.querySelectorAll('.btn');

    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Add ripple effect
            const ripple = document.createElement('span');
            ripple.classList.add('ripple-effect');

            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);

            ripple.style.width = ripple.style.height = `${size}px`;
            ripple.style.left = `${e.clientX - rect.left - size/2}px`;
            ripple.style.top = `${e.clientY - rect.top - size/2}px`;

            this.appendChild(ripple);

            // Remove ripple after animation
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Add any other interactive elements as needed
});

// Add ripple effect styles dynamically
const style = document.createElement('style');
style.textContent = `
    .ripple-effect {
        position: absolute;
        border-radius: 50%;
        background-color: rgba(255, 255, 255, 0.7);
        transform: scale(0);
        animation: ripple 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple {
        to {
            transform: scale(2.5);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
// Loading screen functionality
window.addEventListener('load', function() {
    const loader = document.querySelector('.loader-wrapper');

    // Add fade-out class to loader
    loader.classList.add('fade-out');

    // Remove loader after animation completes
    setTimeout(() => {
        loader.style.display = 'none';
    }, 500);
});

/*script.js - upload page JavaScript functionality for the Vivaha website*/