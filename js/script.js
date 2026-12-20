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

// Send Form Inquiry to WhatsApp
document.getElementById('quoteForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const machine = document.getElementById('machineType').value.trim() || 'Not specified';
    const message = document.getElementById('message').value.trim() || 'No additional details';
    const formMessage = document.getElementById('formMessage');

    // Replace with your WhatsApp number (country code + number, NO '+' or spaces)
    const whatsappNumber = '919898709998';

    const text = `New Inquiry from Website EverestSodaMachine.pages.dev:%0A*Name:* ${encodeURIComponent(name)}%0A*Phone:* ${encodeURIComponent(phone)}%0A*Machine:* ${encodeURIComponent(machine)}%0A*Message:* ${encodeURIComponent(message)}`;

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${text}`;

    // Open WhatsApp in a new tab / app
    window.open(whatsappURL, '_blank');

    // Show confirmation and clear form
    formMessage.textContent = `Opening WhatsApp to send your inquiry, ${name}...`;
    this.reset();
});