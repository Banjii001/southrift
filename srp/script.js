// Mobile navigation toggle
document.querySelector('.mobile-toggle').addEventListener('click', function() {
    document.getElementById('navbar').classList.toggle('active');
});

// Simple form validation
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    this.reset();
});

// Close mobile menu when clicking on a link
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function() {
        document.getElementById('navbar').classList.remove('active');
    });
});