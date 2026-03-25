// Navigation Toggle
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('toggle');
    });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('toggle');
    });
});

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Intersection Observer for Reveal Animations
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('reveal');
            revealObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

// Reveal Animations
document.querySelectorAll('.glass, .skill-category, .project-card, .achievement-card, .section-title, .hero-content > *').forEach(el => {
    el.classList.add('reveal-init');
    revealObserver.observe(el);
});

// Custom Reveal Styles
const revealStyles = document.createElement('style');
revealStyles.textContent = `
    .reveal-init {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
    }
    
    .reveal {
        opacity: 1;
        transform: translateY(0);
    }
    
    .hero-content > *:nth-child(1) { transition-delay: 0.1s; }
    .hero-content > *:nth-child(2) { transition-delay: 0.2s; }
    .hero-content > *:nth-child(3) { transition-delay: 0.3s; }
`;
document.head.appendChild(revealStyles);

console.log('Portfolio Redesign Initialized! 🚀');