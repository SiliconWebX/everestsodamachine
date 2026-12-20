// Mobile Navigation Toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Close mobile menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });
}

// Auto-fill machine name in quote form when clicking "Request Price"
function requestQuote(machineName) {
    const machineInput = document.getElementById('machineType');
    const contactSection = document.getElementById('contact');

    if (machineInput) {
        machineInput.value = machineName;
    }
    if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Send Form Inquiry to WhatsApp
const quoteForm = document.getElementById('quoteForm');

if (quoteForm) {
    quoteForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const machine = document.getElementById('machineType').value.trim() || 'Not specified';
        const message = document.getElementById('message').value.trim() || 'No additional details';
        const formMessage = document.getElementById('formMessage');

        // Country code + number, NO '+' or spaces
        const whatsappNumber = '919898709998';

        const text =
            `New Inquiry from EverestSodaMachine.pages.dev%0A` +
            `*Name:* ${encodeURIComponent(name)}%0A` +
            `*Phone:* ${encodeURIComponent(phone)}%0A` +
            `*Machine:* ${encodeURIComponent(machine)}%0A` +
            `*Message:* ${encodeURIComponent(message)}`;

        const whatsappURL = `https://wa.me/${whatsappNumber}?text=${text}`;

        window.open(whatsappURL, '_blank', 'noopener,noreferrer');

        if (formMessage) {
            formMessage.textContent = `Opening WhatsApp to send your inquiry, ${name}...`;
        }
        this.reset();
    });
}


const lazyImages = document.querySelectorAll('img[data-src]');

if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const img = entry.target;
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            obs.unobserve(img);
        });
    }, { rootMargin: '200px 0px' });

    lazyImages.forEach(img => observer.observe(img));
} else {
    lazyImages.forEach(img => {
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
    });
}