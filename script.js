// ========== CURSOR AND SCREEN GLOW EFFECTS ==========
const cursor = document.querySelector('.cursor');
const cursorGlow = document.querySelector('.cursor-glow');
const screenGlow = document.querySelector('.screen-glow');
let mouseX = 0;
let mouseY = 0;
let isClicking = false;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    // Update cursor position
    cursor.style.left = (mouseX - 12) + 'px';
    cursor.style.top = (mouseY - 12) + 'px';

    // Update glow ring
    cursorGlow.style.left = (mouseX - 30) + 'px';
    cursorGlow.style.top = (mouseY - 30) + 'px';

    // Update screen glow
    screenGlow.style.left = (mouseX - 200) + 'px';
    screenGlow.style.top = (mouseY - 200) + 'px';

    // Update background gradient
    document.body.style.setProperty('--mouse-x', mouseX + 'px');
    document.body.style.setProperty('--mouse-y', mouseY + 'px');

    // Create trail particles occasionally
    if (Math.random() < 0.15) {
        createCursorTrail(mouseX, mouseY);
    }

    // Update mouse position for cards
    document.querySelectorAll('.skill-card, .project-card, .experience-item, .info-item, .social-link').forEach(el => {
        const rect = el.getBoundingClientRect();
        const x = ((mouseX - rect.left) / rect.width) * 100;
        const y = ((mouseY - rect.top) / rect.height) * 100;
        el.style.setProperty('--mouse-x', x + '%');
        el.style.setProperty('--mouse-y', y + '%');
    });
});

document.addEventListener('mousedown', () => {
    isClicking = true;
    cursor.classList.add('clicking');
});

document.addEventListener('mouseup', () => {
    isClicking = false;
    cursor.classList.remove('clicking');
});

document.addEventListener('mouseleave', () => {
    cursor.classList.remove('active');
    cursorGlow.classList.remove('active');
    screenGlow.classList.remove('active');
});

document.addEventListener('mouseenter', () => {
    cursor.classList.add('active');
    cursorGlow.classList.add('active');
    screenGlow.classList.add('active');
});

// Create cursor trail effect
function createCursorTrail(x, y) {
    const trail = document.createElement('div');
    trail.className = 'cursor-trail';
    trail.style.left = (x - 4) + 'px';
    trail.style.top = (y - 4) + 'px';
    document.body.appendChild(trail);

    let opacity = 1;
    let scale = 1;
    const interval = setInterval(() => {
        opacity -= 0.08;
        scale += 0.05;
        trail.style.opacity = opacity;
        trail.style.transform = `scale(${scale})`;

        if (opacity <= 0) {
            clearInterval(interval);
            trail.remove();
        }
    }, 30);
}

// ========== PAGE LOAD ANIMATION ==========
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
    // Trigger initial scroll animations
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.animation = 'fadeInUp 0.8s ease-out forwards';
    });
});

// ========== PARALLAX EFFECT ON SCROLL ==========
let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            const scrolled = window.pageYOffset;
            const parallaxElements = document.querySelectorAll('[data-parallax]');
            
            parallaxElements.forEach(el => {
                const speed = el.getAttribute('data-parallax') || 0.5;
                el.style.transform = `translateY(${scrolled * speed}px)`;
            });
            
            ticking = false;
        });
        ticking = true;
    }
});

// ========== SMOOTH PAGE TRANSITIONS ==========
document.addEventListener('DOMContentLoaded', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease-in-out';
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 50);
});

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.key === '/') {
        e.preventDefault();
        const aboutSection = document.getElementById('about');
        if (aboutSection) aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
    if (e.key === '?') {
        console.log('Keyboard shortcuts: / = About, S = Skills, P = Projects');
    }
});

// ========== PARTICLE ANIMATION ==========
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 80;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 20 + 's';
        particle.style.animationDuration = (Math.random() * 20 + 15) + 's';
        particle.style.width = (Math.random() * 6 + 2) + 'px';
        particle.style.height = particle.style.width;
        particle.style.opacity = Math.random() * 0.5 + 0.3;

        particlesContainer.appendChild(particle);
    }
}

createParticles();

// ========== SCROLL PROGRESS BAR ==========
const scrollProgress = document.querySelector('.scroll-progress');
window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    scrollProgress.style.width = scrolled + '%';
});

// ========== SMOOTH SCROLLING ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ========== SCROLL REVEAL ANIMATIONS ==========
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            // Add stagger delay based on proximity to other elements
            const siblings = entry.target.parentElement?.querySelectorAll('.scroll-reveal') || [];
            let siblingIndex = 0;
            
            for (let i = 0; i < siblings.length; i++) {
                if (siblings[i] === entry.target) {
                    siblingIndex = i;
                    break;
                }
            }

            setTimeout(() => {
                entry.target.classList.add('active');
            }, Math.min(siblingIndex * 80, 500));
            
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.scroll-reveal').forEach(el => {
    observer.observe(el);
});

// ========== CARD HOVER EFFECTS ==========
document.querySelectorAll('.skill-card, .project-card, .experience-item, .info-item, .social-link').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', (x / rect.width) * 100 + '%');
        card.style.setProperty('--mouse-y', (y / rect.height) * 100 + '%');
    });

    card.addEventListener('mouseleave', () => {
        card.style.setProperty('--mouse-x', '50%');
        card.style.setProperty('--mouse-y', '50%');
    });
});