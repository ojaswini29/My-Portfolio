// script.js
// Handles navigation, typing animation, scroll reveal, theme toggle, and contact form.

const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-menu a');
const backToTopButton = document.querySelector('.back-to-top');
const typingElement = document.querySelector('.typing-text');
const form = document.querySelector('.contact-form');

const phrases = [
    'Full Stack Developer',
    'Open Source Contributor',
    'Tech Enthusiast',
    'B.Tech Information Technology Student'
];

let currentPhrase = 0;
let currentLetter = 0;
let isDeleting = false;
const typingDelay = 80;
const erasingDelay = 40;
const nextPhraseDelay = 1800;

function typeWriter() {
    if (!typingElement) return;

    const fullText = phrases[currentPhrase];
    if (isDeleting) {
        typingElement.textContent = fullText.substring(0, currentLetter - 1);
        currentLetter -= 1;
    } else {
        typingElement.textContent = fullText.substring(0, currentLetter + 1);
        currentLetter += 1;
    }

    if (!isDeleting && currentLetter === fullText.length) {
        isDeleting = true;
        setTimeout(typeWriter, nextPhraseDelay);
    } else if (isDeleting && currentLetter === 0) {
        isDeleting = false;
        currentPhrase = (currentPhrase + 1) % phrases.length;
        setTimeout(typeWriter, typingDelay);
    } else {
        setTimeout(typeWriter, isDeleting ? erasingDelay : typingDelay);
    }
}

typeWriter();

if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('open');
    });
}

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu?.classList.remove('open');
    });
});

function handleScroll() {
    if (window.scrollY > 420) {
        backToTopButton?.classList.add('show');
    } else {
        backToTopButton?.classList.remove('show');
    }

    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', handleScroll);

backToTopButton?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll('.fade-up').forEach((section) => {
    revealObserver.observe(section);
});

if (form) {
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        alert('Thank you! Your message has been sent. I will reach out soon.');
        form.reset();
    });
}
