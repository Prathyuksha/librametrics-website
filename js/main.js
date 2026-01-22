/**
 * LibraMetrics - Main JavaScript
 * Smart Testing Infrastructure Website
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all modules
    initNavigation();
    initSectionTabs();
    initScrollEffects();
    initContactForm();
    initMachineCards();
    initAnimations();
});

/**
 * Navigation Module
 */
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const mobileToggle = document.getElementById('mobile-toggle');
    const navLinks = document.getElementById('nav-links');

    // Scroll effect for navbar
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        // Add/remove scrolled class
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });

    // Mobile menu toggle
    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        // Close mobile menu on link click
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Section Tabs Module
 */
function initSectionTabs() {
    const sectionNavBtns = document.querySelectorAll('.section-nav-btn');
    const techSections = document.querySelectorAll('.tech-section');

    sectionNavBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetSection = btn.dataset.section;

            // Update active button
            sectionNavBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Update active section
            techSections.forEach(section => {
                section.classList.remove('active');
                if (section.id === targetSection) {
                    section.classList.add('active');
                }
            });

            // Scroll to section nav if on mobile
            if (window.innerWidth < 768) {
                const sectionNav = document.querySelector('.section-nav');
                if (sectionNav) {
                    sectionNav.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    });
}

/**
 * Scroll Effects Module
 */
function initScrollEffects() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe all cards and sections
    const animatedElements = document.querySelectorAll(
        '.about-card, .machine-card, .arch-layer, .tier-card, .summary-card, .decision-item, .phase-content'
    );

    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Add visible class styles
    const style = document.createElement('style');
    style.textContent = `
        .visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);

    // Parallax effect for hero
    const heroVisual = document.querySelector('.hero-visual');
    if (heroVisual) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            if (scrolled < window.innerHeight) {
                heroVisual.style.transform = `translateY(${scrolled * 0.1}px)`;
            }
        });
    }
}

/**
 * Contact Form Module
 */
function initContactForm() {
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Get form data
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData.entries());

            // Simulate form submission
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;

            submitBtn.innerHTML = 'Sending...';
            submitBtn.disabled = true;

            // Simulate API call
            setTimeout(() => {
                // Show success message
                submitBtn.innerHTML = 'Message Sent!';
                submitBtn.style.background = 'var(--success)';

                // Reset form
                contactForm.reset();

                // Reset button after delay
                setTimeout(() => {
                    submitBtn.innerHTML = originalText;
                    submitBtn.style.background = '';
                    submitBtn.disabled = false;
                }, 3000);

                // Log form data (for demo purposes)
                console.log('Form submitted:', data);
            }, 1500);
        });
    }
}

/**
 * Machine Cards Module
 */
function initMachineCards() {
    const machineCards = document.querySelectorAll('.machine-card');

    machineCards.forEach(card => {
        // Add hover effect with mouse position tracking
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
}

/**
 * Animations Module
 */
function initAnimations() {
    // Animate data points in hero
    const dataPoints = document.querySelectorAll('.data-point');
    dataPoints.forEach((point, index) => {
        setInterval(() => {
            // Simulate data changes
            const values = {
                0: ['512', '498', '521', '505', '517'],
                1: ['18.5', '17.8', '19.2', '18.1', '18.9'],
                2: ['200', '198', '203', '201', '199']
            };

            if (values[index]) {
                const randomValue = values[index][Math.floor(Math.random() * values[index].length)];
                const currentText = point.textContent;
                const prefix = currentText.split('=')[0] + '= ';
                const suffix = currentText.match(/[a-zA-Z%]+$/)?.[0] || '';
                point.textContent = prefix + randomValue + ' ' + suffix;

                // Flash effect
                point.style.background = 'rgba(99, 102, 241, 0.4)';
                setTimeout(() => {
                    point.style.background = '';
                }, 200);
            }
        }, 3000 + index * 1000);
    });

    // Animate stats counter
    const stats = document.querySelectorAll('.stat-value');
    const animateValue = (element, start, end, duration, suffix = '') => {
        const range = end - start;
        const increment = range / (duration / 16);
        let current = start;

        const animate = () => {
            current += increment;
            if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
                element.textContent = end + suffix;
                return;
            }
            element.textContent = Math.round(current) + suffix;
            requestAnimationFrame(animate);
        };

        animate();
    };

    // Observe stats for animation trigger
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                entry.target.classList.add('animated');
                const text = entry.target.textContent;

                if (text.includes('+')) {
                    const num = parseInt(text);
                    animateValue(entry.target, 0, num, 1500, '+');
                } else if (text.includes('%')) {
                    const num = parseInt(text);
                    animateValue(entry.target, 0, num, 1500, '%');
                }
            }
        });
    }, { threshold: 0.5 });

    stats.forEach(stat => statsObserver.observe(stat));

    // Badge pulse animation
    const badgeDot = document.querySelector('.badge-dot');
    if (badgeDot) {
        setInterval(() => {
            badgeDot.style.transform = 'scale(1.5)';
            badgeDot.style.opacity = '0.5';
            setTimeout(() => {
                badgeDot.style.transform = 'scale(1)';
                badgeDot.style.opacity = '1';
            }, 500);
        }, 2000);
    }
}

/**
 * Utility Functions
 */

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Add loading state handler
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Handle visibility change (tab switching)
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        document.title = 'Come back! - LibraMetrics';
    } else {
        document.title = 'LibraMetrics - Smart Testing Infrastructure';
    }
});

// Keyboard navigation for accessibility
document.addEventListener('keydown', (e) => {
    // ESC key closes mobile menu
    if (e.key === 'Escape') {
        const mobileToggle = document.getElementById('mobile-toggle');
        const navLinks = document.getElementById('nav-links');
        if (mobileToggle && navLinks) {
            mobileToggle.classList.remove('active');
            navLinks.classList.remove('active');
        }
    }

    // Arrow keys for section navigation
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        const activeBtn = document.querySelector('.section-nav-btn.active');
        if (activeBtn && document.activeElement.classList.contains('section-nav-btn')) {
            const allBtns = Array.from(document.querySelectorAll('.section-nav-btn'));
            const currentIndex = allBtns.indexOf(activeBtn);

            let newIndex;
            if (e.key === 'ArrowLeft') {
                newIndex = currentIndex > 0 ? currentIndex - 1 : allBtns.length - 1;
            } else {
                newIndex = currentIndex < allBtns.length - 1 ? currentIndex + 1 : 0;
            }

            allBtns[newIndex].click();
            allBtns[newIndex].focus();
        }
    }
});

// Console branding
console.log('%c LibraMetrics ',
    'background: linear-gradient(135deg, #6366f1, #8b5cf6); color: white; font-size: 20px; padding: 10px 20px; border-radius: 5px;'
);
console.log('%c Smart Testing Infrastructure for India ',
    'color: #6366f1; font-size: 14px;'
);
console.log('%c TANSEED 8.0 Ready | Deep-Tech Startup ',
    'color: #10b981; font-size: 12px;'
);
