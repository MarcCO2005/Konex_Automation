/* =====================================================
   KONEX AUTOMATION - JAVASCRIPT
   Animations, Interactions & Effects
   ===================================================== */

// =====================================================
// THEME SYSTEM — Toggle Light / Dark
// =====================================================
const THEME_KEY = 'konex-theme';
const ICONS = { light: '☀️', dark: '🌙' };

function getTheme() {
    return document.documentElement.getAttribute('data-theme') || 'light';
}

function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
    syncToggleIcon(theme);
}

function syncToggleIcon(theme) {
    const icon = document.getElementById('toggleIcon');
    if (icon) icon.textContent = ICONS[theme];
}

function initThemeToggle() {
    const btn = document.getElementById('themeToggle');
    if (!btn) return;

    // Sync icon to current theme on init
    syncToggleIcon(getTheme());

    btn.addEventListener('click', () => {
        const next = getTheme() === 'dark' ? 'light' : 'dark';

        // Play spin animation
        btn.classList.add('switching');
        btn.addEventListener('animationend', () => btn.classList.remove('switching'), { once: true });

        applyTheme(next);
    });
}



// =====================================================
// SERVICE ADD BUTTON & FLIP SYSTEM
// =====================================================
const serviceCart = new Set();

/**
 * Toggle the "added" state on all .service-add-btn buttons
 * that share the same data-service value, and sync with
 * the contact form dropdown checkboxes.
 */
function toggleServiceAdd(btn, event) {
    event.stopPropagation(); // don't trigger card flip on mobile

    const service = btn.dataset.service;

    if (serviceCart.has(service)) {
        serviceCart.delete(service);
    } else {
        serviceCart.add(service);
    }

    // Sync ALL buttons with this service name (front + back)
    syncAddButtons();
    syncDropdownWithCart();
    updateServicesLabel();
    updateServicesHiddenInput();
}

function syncAddButtons() {
    document.querySelectorAll('.service-add-btn').forEach(btn => {
        btn.classList.toggle('added', serviceCart.has(btn.dataset.service));
        btn.setAttribute('aria-pressed', serviceCart.has(btn.dataset.service));
    });
}

// ── Mobile click-to-flip (only on touch / no-hover devices) ──
function initMobileFlip() {
    const isTouchDevice = window.matchMedia('(hover: none)').matches;
    if (!isTouchDevice) return;

    document.querySelectorAll('.service-card-flip').forEach(card => {
        card.addEventListener('click', (e) => {
            // Don't flip if the add button was clicked
            if (e.target.closest('.service-add-btn')) return;

            const isFlipped = card.classList.contains('flipped');
            // Close all other cards first
            document.querySelectorAll('.service-card-flip.flipped').forEach(c => {
                if (c !== card) c.classList.remove('flipped');
            });
            card.classList.toggle('flipped', !isFlipped);
        });
    });

    // Tap outside → close all
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.service-card-flip')) {
            document.querySelectorAll('.service-card-flip.flipped')
                .forEach(c => c.classList.remove('flipped'));
        }
    });
}

// ── Contact form dropdown ──
function toggleServicesDropdown() {
    const dropdown = document.getElementById('servicesDropdown');
    const chevron = document.getElementById('servicesChevron');
    if (!dropdown) return;

    const isOpen = dropdown.classList.toggle('open');
    chevron.classList.toggle('open', isOpen);

    if (isOpen) {
        setTimeout(() => {
            document.addEventListener('click', closeServicesDropdownOutside, { once: true });
        }, 0);
    }
}

function closeServicesDropdownOutside(e) {
    const ms = document.getElementById('servicesMultiselect');
    if (ms && !ms.contains(e.target)) {
        document.getElementById('servicesDropdown')?.classList.remove('open');
        document.getElementById('servicesChevron')?.classList.remove('open');
    }
}

function onDropdownChange(checkbox) {
    const service = checkbox.value;
    if (checkbox.checked) {
        serviceCart.add(service);
    } else {
        serviceCart.delete(service);
    }
    syncAddButtons();
    updateServicesLabel();
    updateServicesHiddenInput();
}

function syncDropdownWithCart() {
    document.querySelectorAll('.service-checkbox').forEach(cb => {
        cb.checked = serviceCart.has(cb.value);
    });
}

function updateServicesLabel() {
    const label = document.getElementById('servicesHeaderLabel');
    const header = document.getElementById('servicesHeader');
    if (!label) return;
    const count = serviceCart.size;
    if (count === 0) {
        label.textContent = 'Selecciona los servicios';
        header.classList.remove('has-items');
    } else if (count === 1) {
        label.textContent = `1 servicio seleccionado`;
        header.classList.add('has-items');
    } else {
        label.textContent = `${count} servicios seleccionados`;
        header.classList.add('has-items');
    }
}

function updateServicesHiddenInput() {
    const input = document.getElementById('servicesHiddenInput');
    if (input) input.value = Array.from(serviceCart).join(', ');
}


// =====================================================
// PARTICLES SYSTEM
// =====================================================
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 20 + 's';
        particle.style.animationDuration = (15 + Math.random() * 10) + 's';
        particlesContainer.appendChild(particle);
    }
}

// =====================================================
// NAVBAR SCROLL EFFECT
// =====================================================
function initNavbar() {
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// =====================================================
// MOBILE MENU TOGGLE
// =====================================================
function initMobileMenu() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navLinks = document.getElementById('navLinks');

    mobileMenuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        mobileMenuToggle.classList.toggle('active');
    });

    // Close menu when clicking on a link
    const links = navLinks.querySelectorAll('a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
        });
    });
}

// =====================================================
// SMOOTH SCROLL
// =====================================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const href = this.getAttribute('href');

            if (href === '#') {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
                return;
            }

            try {
                const target = document.querySelector(href);
                if (target) {
                    const offsetTop = target.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            } catch (err) {
                console.warn('Invalid selector for smooth scroll:', href);
            }
        });
    });
}

// =====================================================
// FLIP CARDS - MOBILE TOUCH SUPPORT
// =====================================================
function initFlipCards() {
    const flipCards = document.querySelectorAll('.service-card-flip');

    flipCards.forEach(card => {
        card.addEventListener('click', function (e) {
            // If clicking the Añadir button, skip ripple (button handles its own logic)
            if (e.target.closest('.service-cart-btn')) return;

            // Ripple effect on the visible front face
            const front = this.querySelector('.service-card-front');
            if (!front) return;

            const rect = front.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const size = Math.max(rect.width, rect.height) * 2;

            const ripple = document.createElement('span');
            ripple.className = 'service-ripple';
            ripple.style.width = size + 'px';
            ripple.style.height = size + 'px';
            ripple.style.left = (x - size / 2) + 'px';
            ripple.style.top = (y - size / 2) + 'px';

            front.appendChild(ripple);
            ripple.addEventListener('animationend', () => ripple.remove());
        });
    });
}

// =====================================================
// INTERSECTION OBSERVER - SCROLL ANIMATIONS
// =====================================================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px 50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all cards
    const cards = document.querySelectorAll('.glass-card, .service-card-flip');
    cards.forEach((card) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = `opacity 0.4s ease-out, transform 0.4s ease-out`;
        observer.observe(card);
    });
}

// =====================================================
// ANIMATED COUNTER
// =====================================================
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = Math.round(target);
            clearInterval(timer);
        } else {
            element.textContent = Math.round(current);
        }
    }, 16);
}

// =====================================================
// STATS COUNTER ON SCROLL
// =====================================================
function initStatsCounter() {
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                entry.target.classList.add('counted');

                const statNumbers = entry.target.querySelectorAll('.stat-number-large');
                statNumbers.forEach(stat => {
                    const text = stat.textContent;
                    const number = parseInt(text.replace(/\D/g, ''));

                    if (!isNaN(number)) {
                        stat.textContent = '0';
                        animateCounter(stat, number, 2000);

                        // Add back the suffix if exists
                        setTimeout(() => {
                            if (text.includes('%')) {
                                stat.textContent = stat.textContent + '%';
                            } else if (text.includes('+')) {
                                stat.textContent = stat.textContent + '+';
                            }
                        }, 2000);
                    }
                });
            }
        });
    }, { threshold: 0.5 });

    const aboutCard = document.querySelector('.about-card');
    if (aboutCard) {
        statsObserver.observe(aboutCard);
    }
}

// =====================================================
// PARALLAX EFFECT (SUBTLE)
// =====================================================
function initParallax() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const sphere = document.querySelector('.sphere-container');

        if (sphere) {
            sphere.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
    });
}

// =====================================================
// CURSOR GLOW EFFECT (OPTIONAL - DESKTOP ONLY)
// =====================================================
function initCursorGlow() {
    if (window.innerWidth > 1024) {
        const cursor = document.createElement('div');
        cursor.className = 'cursor-glow';
        cursor.style.cssText = `
            position: fixed;
            width: 300px;
            height: 300px;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(230, 100, 127, 0.15) 0%, transparent 70%);
            pointer-events: none;
            z-index: 9999;
            transform: translate(-50%, -50%);
            transition: opacity 0.3s ease;
            opacity: 0;
        `;
        document.body.appendChild(cursor);

        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            cursor.style.opacity = '1';
        });

        document.addEventListener('mouseleave', () => {
            cursor.style.opacity = '0';
        });
    }
}

// =====================================================
// DEBOUNCE UTILITY
// =====================================================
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

// =====================================================
// RESIZE HANDLER
// =====================================================
function initResizeHandler() {
    const handleResize = debounce(() => {
        // Reinit flip cards on resize
        initFlipCards();
    }, 250);

    window.addEventListener('resize', handleResize);
}

// =====================================================
// LAZY LOAD IMAGES (IF NEEDED)
// =====================================================
function initLazyLoad() {
    const images = document.querySelectorAll('img[data-src]');

    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// =====================================================
// PERFORMANCE OPTIMIZATION
// =====================================================
function optimizePerformance() {
    // Add will-change to animated elements
    const animatedElements = document.querySelectorAll('.sphere, .service-card-inner, .glass-card');
    animatedElements.forEach(el => {
        el.style.willChange = 'transform, opacity';
    });

    // Remove will-change after animation completes
    setTimeout(() => {
        animatedElements.forEach(el => {
            el.style.willChange = 'auto';
        });
    }, 3000);
}

// =====================================================
// FORM VALIDATION AND SUBMISSION
// =====================================================
function initFormValidation() {
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            // Get form inputs
            const inputs = contactForm.querySelectorAll('input[required], textarea[required], select[required]');
            let isValid = true;

            // Validate each required field
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.classList.add('error');

                    // Remove error class after animation
                    setTimeout(() => {
                        input.classList.remove('error');
                    }, 300);
                } else {
                    input.classList.remove('error');
                }
            });

            // Email validation
            const emailInput = document.getElementById('email');
            if (emailInput && emailInput.value.trim()) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(emailInput.value.trim())) {
                    isValid = false;
                    emailInput.classList.add('error');
                    setTimeout(() => {
                        emailInput.classList.remove('error');
                    }, 300);
                }
            }

            if (isValid) {
                // Disable submit button to prevent double submission
                const submitButton = contactForm.querySelector('button[type="submit"]');
                const originalButtonText = submitButton.innerHTML;
                submitButton.disabled = true;
                submitButton.innerHTML = '<span>Enviando...</span>';

                // Collect form data
                // Helper to read the visible label of a select
                const getSelectLabel = (id) => {
                    const sel = document.getElementById(id);
                    return sel ? sel.options[sel.selectedIndex].text : 'No especificado';
                };

                const formData = {
                    nombre: document.getElementById('name').value.trim(),
                    email: document.getElementById('email').value.trim(),
                    telefono: document.getElementById('phone').value.trim(),
                    empresa: document.getElementById('company').value.trim() || 'No especificado',
                    tamano_empresa: getSelectLabel('companySize'),
                    presupuesto: getSelectLabel('budget'),
                    servicios: document.getElementById('servicesHiddenInput').value || 'No especificado',
                    mensaje: document.getElementById('message').value.trim(),
                    fecha: new Date().toISOString(),
                    origen: 'Landing Page - Konex Automation - Diagnóstico'
                };

                try {
                    // Send data to n8n webhook
                    const response = await fetch('https://n8n.konexautomation.com/webhook/e7fa447a-d869-4bba-a1d4-02291bde5a00', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify(formData)
                    });

                    if (response.ok) {
                        // Success - show success message
                        console.log('✅ Formulario enviado correctamente a n8n');
                        showSuccessMessage();
                    } else {
                        // Error response from webhook
                        console.error('❌ Error al enviar formulario:', response.status);
                        alert('Hubo un error al enviar el formulario. Por favor, intenta de nuevo o contáctanos directamente por WhatsApp.');
                        submitButton.disabled = false;
                        submitButton.innerHTML = originalButtonText;
                    }
                } catch (error) {
                    // Network error
                    console.error('❌ Error de red al enviar formulario:', error);
                    alert('Hubo un error de conexión. Por favor, verifica tu internet e intenta de nuevo.');
                    submitButton.disabled = false;
                    submitButton.innerHTML = originalButtonText;
                }
            }
        });

        // Remove error class on input
        const formInputs = contactForm.querySelectorAll('.form-input, .form-textarea');
        formInputs.forEach(input => {
            input.addEventListener('input', () => {
                input.classList.remove('error');
            });
        });
    }
}

// Show success message
function showSuccessMessage() {
    const form = document.getElementById('contactForm');
    const successMessage = document.getElementById('formSuccess');

    if (form && successMessage) {
        form.style.display = 'none';
        successMessage.style.display = 'flex';
    }
}

// Reset form (global function for onclick)
function resetForm() {
    const form = document.getElementById('contactForm');
    const successMessage = document.getElementById('formSuccess');

    if (form && successMessage) {
        form.reset();
        form.style.display = 'block';
        successMessage.style.display = 'none';
    }
}

// =====================================================
// INITIALIZE ALL ON DOM READY
// =====================================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Konex Automation - Initializing...');

    // Initialize theme toggle
    initThemeToggle();

    // Service add-buttons — event delegation
    document.querySelector('.services-grid')?.addEventListener('click', (e) => {
        const btn = e.target.closest('.service-add-btn');
        if (btn) toggleServiceAdd(btn, e);
    });

    // Mobile flip (touch devices only)
    initMobileFlip();

    // Create particles
    createParticles();

    // Initialize navbar
    initNavbar();

    // Initialize mobile menu
    initMobileMenu();

    // Initialize smooth scroll
    initSmoothScroll();

    // Initialize scroll animations
    initScrollAnimations();

    // Initialize stats counter
    initStatsCounter();

    // Initialize resize handler
    initResizeHandler();

    // Initialize lazy load
    initLazyLoad();

    // Optimize performance
    optimizePerformance();

    // Initialize form validation
    initFormValidation();

    console.log('✅ Konex Automation - Ready!');
});



// =====================================================
// PAGE LOAD ANIMATION
// =====================================================
window.addEventListener('load', () => {
    document.body.classList.add('loaded');

    // Trigger hero animation
    const heroContent = document.querySelector('.hero-content');
    const heroVisual = document.querySelector('.hero-visual');

    if (heroContent) {
        heroContent.style.animation = 'fade-in-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards';
    }

    if (heroVisual) {
        heroVisual.style.animation = 'fade-in-rotate 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards';
    }
});
