// GSAP ScrollTrigger registration
gsap.registerPlugin(ScrollTrigger);

// Loading animation
window.addEventListener('load', () => {
    const loading = document.getElementById('loading');
    gsap.to(loading, {
        opacity: 0,
        duration: 0.5,
        onComplete: () => {
            loading.style.display = 'none';
            initAnimations();
        }
    });
});

function initAnimations() {
    // Create floating particles
    createParticles();

    // Hero section animations
    const heroTimeline = gsap.timeline();
    heroTimeline
        .to('.hero h1', { opacity: 1, y: 0, duration: 1, ease: 'power2.out' })
        .to('.hero .subtitle', { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, '-=0.5')
        .to('.hero .description', { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, '-=0.3')
        .to('.hero .cta-button', { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }, '-=0.2');

    // Section titles animation
    gsap.utils.toArray('.section-title').forEach(title => {
        gsap.to(title, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            scrollTrigger: {
                trigger: title,
                start: 'top 80%',
                end: 'bottom 20%',
                toggleActions: 'play none none none'
            }
        });
    });

    // About section animations
    gsap.to('.profile-image', {
        opacity: 1,
        scale: 1,
        duration: 0.8,
        scrollTrigger: {
            trigger: '.about-content',
            start: 'top 70%'
        }
    });

    gsap.to('.about-text', {
        opacity: 1,
        x: 0,
        duration: 0.8,
        delay: 0.2,
        scrollTrigger: {
            trigger: '.about-content',
            start: 'top 70%'
        }
    });

    // Skills animation
    gsap.utils.toArray('.skill-category').forEach((category, i) => {
        gsap.to(category, {
            opacity: 1,
            y: 0,
            duration: 0.6,
            delay: i * 0.1,
            scrollTrigger: {
                trigger: category,
                start: 'top 80%'
            }
        });
    });

    // Skill bars animation
    ScrollTrigger.create({
        trigger: '.skills',
        start: 'top 50%',
        onEnter: () => animateSkillBars()
    });

    // Projects animation
    gsap.utils.toArray('.project-card').forEach((card, i) => {
        gsap.to(card, {
            opacity: 1,
            y: 0,
            duration: 0.6,
            delay: i * 0.2,
            scrollTrigger: {
                trigger: card,
                start: 'top 80%'
            }
        });
    });

    // Contact section animations
    gsap.to('.contact-info', {
        opacity: 1,
        x: 0,
        duration: 0.8,
        scrollTrigger: {
            trigger: '.contact-content',
            start: 'top 70%'
        }
    });

    gsap.to('.contact-form', {
        opacity: 1,
        x: 0,
        duration: 0.8,
        delay: 0.2,
        scrollTrigger: {
            trigger: '.contact-content',
            start: 'top 70%'
        }
    });

    // Parallax effect for hero background
    gsap.to('.hero', {
        backgroundPosition: '50% 100%',
        ease: 'none',
        scrollTrigger: {
            trigger: '.hero',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
        }
    });

    // Navbar scroll effect
    ScrollTrigger.create({
        start: 'top -80',
        end: 99999,
        toggleClass: {className: 'scrolled', targets: '#navbar'}
    });
}

function createParticles() {
    const hero = document.querySelector('.hero');
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.width = Math.random() * 10 + 5 + 'px';
        particle.style.height = particle.style.width;
        particle.style.animationDelay = Math.random() * 6 + 's';
        hero.appendChild(particle);
    }
}

function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    skillBars.forEach(bar => {
        const width = bar.getAttribute('data-width');
        gsap.to(bar, {
            width: width + '%',
            duration: 1.5,
            ease: 'power2.out'
        });
    });
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Form submission
document.querySelector('.contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Animate submit button
    const btn = this.querySelector('.submit-btn');
    const originalText = btn.textContent;
    
    gsap.to(btn, {
        scale: 0.95,
        duration: 0.1,
        yoyo: true,
        repeat: 1,
        onComplete: () => {
            btn.textContent = 'Sending...';
            btn.disabled = true;
            
            // Simulate form submission
            setTimeout(() => {
                btn.textContent = 'Message Sent!';
                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.disabled = false;
                    this.reset();
                }, 2000);
            }, 1500);
        }
    });
});

// Add hover effects to project cards
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        gsap.to(card, {
            scale: 1.02,
            duration: 0.3,
            ease: 'power2.out'
        });
    });
    
    card.addEventListener('mouseleave', () => {
        gsap.to(card, {
            scale: 1,
            duration: 0.3,
            ease: 'power2.out'
        });
    });
});

// Typing effect for hero subtitle
ScrollTrigger.create({
    trigger: '.hero',
    start: 'top center',
    onEnter: () => {
        gsap.to('.hero .subtitle', {
            duration: 2,
            text: {
                value: "Full Stack Developer & UI/UX Designer",
                delimiter: ""
            },
            ease: "none"
        });
    }
});

// Add some interactive hover effects
document.querySelectorAll('.cta-button, .submit-btn').forEach(btn => {
    btn.addEventListener('mouseenter', () => {
        gsap.to(btn, {
            scale: 1.05,
            duration: 0.3,
            ease: 'power2.out'
        });
    });
    
    btn.addEventListener('mouseleave', () => {
        gsap.to(btn, {
            scale: 1,
            duration: 0.3,
            ease: 'power2.out'
        });
    });
});

// Add stagger effect to skill items
ScrollTrigger.create({
    trigger: '.skills',
    start: 'top 60%',
    onEnter: () => {
        gsap.from('.skill-item', {
            opacity: 0,
            y: 20,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power2.out'
        });
    }
});

// Mobile menu toggle (basic implementation)
const createMobileMenu = () => {
    if (window.innerWidth <= 768) {
        const navLinks = document.querySelector('.nav-links');
        const hamburger = document.createElement('div');
        hamburger.className = 'hamburger';
        hamburger.innerHTML = '☰';
        hamburger.style.cssText = `
            font-size: 1.5rem;
            cursor: pointer;
            display: block;
        `;
        
        hamburger.addEventListener('click', () => {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
            if (navLinks.style.display === 'flex') {
                navLinks.style.cssText = `
                    position: fixed;
                    top: 70px;
                    left: 0;
                    width: 100%;
                    background: white;
                    flex-direction: column;
                    padding: 1rem;
                    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
                `;
            }
        });
        
        document.querySelector('.nav-container').appendChild(hamburger);
    }
};

// Initialize mobile menu on load and resize
window.addEventListener('load', createMobileMenu);
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        const hamburger = document.querySelector('.hamburger');
        if (hamburger) hamburger.remove();
        document.querySelector('.nav-links').style.display = 'flex';
    }
});

// Add cursor follow effect
const cursor = document.createElement('div');
cursor.style.cssText = `
    position: fixed;
    width: 20px;
    height: 20px;
    background: rgba(102, 126, 234, 0.5);
    border-radius: 50%;
    pointer-events: none;
    z-index: 9999;
    transition: transform 0.1s ease;
`;
document.body.appendChild(cursor);

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX - 10 + 'px';
    cursor.style.top = e.clientY - 10 + 'px';
});

document.querySelectorAll('a, button, .project-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.style.transform = 'scale(2)';
        cursor.style.background = 'rgba(102, 126, 234, 0.8)';
    });
    
    el.addEventListener('mouseleave', () => {
        cursor.style.transform = 'scale(1)';
        cursor.style.background = 'rgba(102, 126, 234, 0.5)';
    });
});

// Add scroll progress indicator
const progressBar = document.createElement('div');
progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 0%;
    height: 3px;
    background: linear-gradient(90deg, #667eea, #764ba2);
    z-index: 10001;
    transition: width 0.1s ease;
`;
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
    const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    progressBar.style.width = scrollPercent + '%';
});