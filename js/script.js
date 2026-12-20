// Mobile Navigation Toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Auto-fill machine name in quote form when clicking "Request Price"
function requestQuote(machineName) {
    document.getElementById('machineType').value = machineName;
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
}

// Form Submission Handling
document.getElementById('quoteForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const formMessage = document.getElementById('formMessage');
    
    // Display confirmation message
    formMessage.textContent = `Thank you, ${name}! Our sales team will contact you shortly.`;
    
    // Clear form fields
    this.reset();
});
