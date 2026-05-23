/* ==========================================================================
   Muhilinian M - Portfolio Main Script
   Features: Typing effect, dark/light theme toggle, mobile menu, scroll reveal,
             active scroll tracker (Scroll Spy), and interactive skills display.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. Dark/Light Theme Handler
    // ==========================================
    const themeCheckbox = document.getElementById('theme-checkbox');
    const currentTheme = localStorage.getItem('theme') || 'dark';

    // Set initial theme
    document.documentElement.setAttribute('data-theme', currentTheme);
    if (currentTheme === 'light') {
        themeCheckbox.checked = true;
    }

    // Theme Switch Event Listener
    themeCheckbox.addEventListener('change', (e) => {
        if (e.target.checked) {
            document.documentElement.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
        }
    });

    // ==========================================
    // 2. Typing Animation Loop
    // ==========================================
    const typingSpan = document.querySelector('.typing-text');
    const roles = [
        "Electronics & Communication Eng. Student",
        "Embedded Systems Enthusiast",
        "Web Developer"
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeEffect() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            // Delete characters
            typingSpan.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Deleting is faster
        } else {
            // Add characters
            typingSpan.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }

        // Handle typing state changes
        if (!isDeleting && charIndex === currentRole.length) {
            // Pause at the end of the text
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            // Short pause before starting next word
            typingSpeed = 500;
        }

        setTimeout(typeEffect, typingSpeed);
    }

    if (typingSpan) {
        typeEffect();
    }

    // ==========================================
    // 3. Mobile Hamburger Navigation
    // ==========================================
    const hamburger = document.querySelector('.hamburger');
    const navLinksContainer = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('open');
        navLinksContainer.classList.toggle('open');
    });

    // Close menu when clicking on any link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('open');
            navLinksContainer.classList.remove('open');
        });
    });

    // ==========================================
    // 4. Scroll Spy (Active Link Tracker) & Header Shrink
    // ==========================================
    const sections = document.querySelectorAll('section, header.hero');
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        // Sticky Header shrink on scroll
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active Link Highlighter (Scroll Spy)
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120; // Offset for sticky nav height
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });

    // ==========================================
    // 5. Scroll Reveal & Skill Progress Bar Trigger
    // ==========================================
    const revealElements = document.querySelectorAll('.reveal');
    const skillBars = document.querySelectorAll('.skill-bar-fill');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // If it is the skills section, animate skill bars
                if (entry.target.id === 'skills' || entry.target.contains(document.querySelector('.skill-bar-fill'))) {
                    animateSkillBars();
                }
                
                observer.unobserve(entry.target); // Reveal only once
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(elem => {
        revealObserver.observe(elem);
    });

    function animateSkillBars() {
        skillBars.forEach(bar => {
            const percent = bar.getAttribute('data-percent');
            bar.style.width = `${percent}%`;
        });
    }

    // Fallback animation triggers in case observer hasn't run on reload/restoring scroll
    setTimeout(() => {
        // If skill elements are already visible on reload
        const skillsSection = document.getElementById('skills');
        if (skillsSection && skillsSection.getBoundingClientRect().top < window.innerHeight) {
            animateSkillBars();
        }
    }, 500);

    // ==========================================
    // 6. Contact Form Interactive Success State
    // ==========================================
    const contactForm = document.getElementById('portfolio-contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            
            // Mock sending animation
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.7';
            submitBtn.innerHTML = `
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" class="spinner" style="animation: spin 1s linear infinite; margin-right: 8px;">
                    <circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,0.2)"></circle>
                    <path d="M12 2a10 10 0 0 1 10 10" stroke="#fff"></path>
                </svg> Sending Message...
            `;
            
            // CSS Spinner style dynamically injected
            if (!document.getElementById('spinner-style')) {
                const style = document.createElement('style');
                style.id = 'spinner-style';
                style.textContent = `
                    @keyframes spin {
                        0% { transform: rotate(0deg); }
                        100% { transform: rotate(360deg); }
                    }
                `;
                document.head.appendChild(style);
            }
            
            setTimeout(() => {
                // Success State visual alert
                submitBtn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
                submitBtn.style.boxShadow = '0 4px 15px rgba(16, 185, 129, 0.4)';
                submitBtn.innerHTML = `
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" style="margin-right: 8px;">
                        <polyline points="20 6 9 17 4 12"></polyline>
                    </svg> Sent Successfully!
                `;
                
                // Clear the form fields
                contactForm.reset();
                
                // Restore button back after a delay
                setTimeout(() => {
                    submitBtn.disabled = false;
                    submitBtn.style.opacity = '1';
                    submitBtn.style.background = 'var(--accent-gradient)';
                    submitBtn.style.boxShadow = '0 4px 15px var(--accent-glow)';
                    submitBtn.innerHTML = originalText;
                }, 3000);
                
            }, 1800);
        });
    }
});
