// Functionality to highlight active section in Nav
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function(e) {
        console.log(`Navigating to: ${this.textContent}`);
        // Basic smooth scroll interaction
    });
});

// Example: Display a welcome alert for first-time fans
window.onload = () => {
    console.log("ShadowFox XI Fan Portal Loaded Successfully.");
};

// Simple logic for the 'Buy Ticket' button
document.querySelector('.btn-ticket').addEventListener('click', () => {
    alert("Ticket booking window opens soon! Stay tuned.");
});