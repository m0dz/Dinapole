// ============================================
// LOADING SCREEN
// ============================================
window.addEventListener('load', function () {
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.classList.add('hidden');
    }, 1500);
});

// ============================================
// PARTICLE SYSTEM
// ============================================
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const colors = ['#5CB85C', '#FF6B35', '#FFD93D', '#2D5F2E'];
    const particleCount = 20;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';

        const size = Math.random() * 20 + 10;
        const color = colors[Math.floor(Math.random() * colors.length)];
        const left = Math.random() * 100;
        const delay = Math.random() * 15;
        const duration = Math.random() * 10 + 10;

        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.background = color;
        particle.style.left = `${left}%`;
        particle.style.top = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${delay}s`;
        particle.style.animationDuration = `${duration}s`;

        particlesContainer.appendChild(particle);
    }
}

createParticles();

// ============================================
// SCROLL ANIMATIONS (Intersection Observer)
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');

            // Animate child cards with stagger
            if (entry.target.classList.contains('menu-section')) {
                const cards = entry.target.querySelectorAll('.menu-card');
                cards.forEach((card, index) => {
                    setTimeout(() => {
                        card.classList.add('visible');
                    }, index * 200);
                });
            }
        }
    });
}, observerOptions);

// Observe elements
document.addEventListener('DOMContentLoaded', function () {
    const sections = document.querySelectorAll('.section-title, .reservation-form, .menu-card');
    sections.forEach(section => {
        observer.observe(section);
    });

    // Set minimum date for reservation to today
    const dateInput = document.getElementById('date');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }
});

// ============================================
// NAVBAR SCROLL EFFECT
// ============================================
let lastScroll = 0;
window.addEventListener('scroll', function () {
    const navbar = document.getElementById('navbar');
    const currentScroll = window.pageYOffset;

    // Add/remove scrolled class
    if (currentScroll > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Update footer status randomly
    const statusMsg = document.getElementById('status-msg');
    if (Math.random() > 0.98) {
        statusMsg.style.opacity = "1";
        setTimeout(() => {
            statusMsg.style.opacity = "0";
        }, 3000);
    }

    lastScroll = currentScroll;
});

// ============================================
// SMOOTH SCROLL TO SECTION
// ============================================
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// ============================================
// SPECIAL OFFER MODAL
// ============================================
function showSpecialOffer() {
    const offerModal = new bootstrap.Modal(document.getElementById('offerModal'));
    offerModal.show();
}

// ============================================
// ADD TO ORDER FUNCTION
// ============================================
function addToOrder(pizzaName) {
    // Create custom notification
    const notification = document.createElement('div');
    notification.style.cssText = `
                position: fixed;
                top: 100px;
                right: 20px;
                background: linear-gradient(135deg, #5CB85C, #2D5F2E);
                color: white;
                padding: 20px 30px;
                border-radius: 15px;
                box-shadow: 0 10px 40px rgba(0,0,0,0.2);
                z-index: 9999;
                animation: slideIn 0.5s ease;
                max-width: 350px;
            `;
    notification.innerHTML = `
                <div style="display: flex; align-items: center; gap: 15px;">
                    <i class="fas fa-check-circle" style="font-size: 1.5rem;"></i>
                    <div>
                        <strong style="display: block; margin-bottom: 5px;">¡Añadido al pedido!</strong>
                        <span style="font-size: 0.9rem; opacity: 0.9;">${pizzaName}</span>
                    </div>
                </div>
            `;

    document.body.appendChild(notification);

    // Add animation keyframes
    if (!document.getElementById('slideInAnimation')) {
        const style = document.createElement('style');
        style.id = 'slideInAnimation';
        style.textContent = `
                    @keyframes slideIn {
                        from {
                            transform: translateX(400px);
                            opacity: 0;
                        }
                        to {
                            transform: translateX(0);
                            opacity: 1;
                        }
                    }
                    @keyframes slideOut {
                        from {
                            transform: translateX(0);
                            opacity: 1;
                        }
                        to {
                            transform: translateX(400px);
                            opacity: 0;
                        }
                    }
                `;
        document.head.appendChild(style);
    }

    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.5s ease forwards';
        setTimeout(() => {
            notification.remove();
        }, 500);
    }, 3000);
}

// ============================================
// RESERVATION FORM HANDLER
// ============================================
function handleReservation(event) {
    event.preventDefault();

    // Capture form data
    const name = document.getElementById('name').value;
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;
    const guests = document.getElementById('guests').value;
    const notes = document.getElementById('notes').value;

    // Validate
    if (name && date && time) {
        // Format date for display
        const dateObj = new Date(date);
        const formattedDate = dateObj.toLocaleDateString('es-ES', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        // Create success notification
        const notification = document.createElement('div');
        notification.style.cssText = `
                    position: fixed;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    background: white;
                    padding: 40px;
                    border-radius: 25px;
                    box-shadow: 0 20px 60px rgba(0,0,0,0.3);
                    z-index: 9999;
                    text-align: center;
                    max-width: 500px;
                    width: 90%;
                    animation: popIn 0.5s cubic-bezier(0.4, 0, 0.2, 1);
                `;
        notification.innerHTML = `
                    <div style="font-size: 4rem; margin-bottom: 1rem; color: #5CB85C;">
                        <i class="fas fa-check-circle"></i>
                    </div>
                    <h3 style="color: #2D5F2E; margin-bottom: 1rem; font-family: 'Poppins', sans-serif;">
                        ¡Reserva Confirmada!
                    </h3>
                    <p style="color: #666; margin-bottom: 0.5rem;">
                        <strong>${name}</strong>, tu mesa está reservada
                    </p>
                    <div style="background: #E8F5E9; padding: 20px; border-radius: 15px; margin: 20px 0; text-align: left;">
                        <p style="margin: 5px 0;"><i class="fas fa-calendar me-2"></i><strong>${formattedDate}</strong></p>
                        <p style="margin: 5px 0;"><i class="fas fa-clock me-2"></i><strong>${time}</strong></p>
                        <p style="margin: 5px 0;"><i class="fas fa-users me-2"></i><strong>${guests} persona(s)</strong></p>
                        ${notes ? `<p style="margin: 5px 0;"><i class="fas fa-comment me-2"></i><em>${notes}</em></p>` : ''}
                    </div>
                    <p style="color: #5CB85C; font-weight: 600;">¡Te esperamos! 🍕</p>
                    <button onclick="this.parentElement.remove()" style="
                        margin-top: 20px;
                        background: linear-gradient(135deg, #5CB85C, #2D5F2E);
                        color: white;
                        border: none;
                        padding: 12px 30px;
                        border-radius: 25px;
                        font-weight: 600;
                        cursor: pointer;
                        transition: all 0.3s;
                    " onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">
                        Cerrar
                    </button>
                `;

        document.body.appendChild(notification);

        // Add popIn animation
        if (!document.getElementById('popInAnimation')) {
            const style = document.createElement('style');
            style.id = 'popInAnimation';
            style.textContent = `
                        @keyframes popIn {
                            from {
                                transform: translate(-50%, -50%) scale(0.5);
                                opacity: 0;
                            }
                            to {
                                transform: translate(-50%, -50%) scale(1);
                                opacity: 1;
                            }
                        }
                    `;
            document.head.appendChild(style);
        }

        // Reset form
        document.getElementById('bookingForm').reset();
    } else {
        // Error notification
        const errorNotification = document.createElement('div');
        errorNotification.style.cssText = `
                    position: fixed;
                    top: 100px;
                    right: 20px;
                    background: linear-gradient(135deg, #FF6B35, #FF8C42);
                    color: white;
                    padding: 20px 30px;
                    border-radius: 15px;
                    box-shadow: 0 10px 40px rgba(0,0,0,0.2);
                    z-index: 9999;
                    animation: slideIn 0.5s ease;
                `;
        errorNotification.innerHTML = `
                    <div style="display: flex; align-items: center; gap: 15px;">
                        <i class="fas fa-exclamation-circle" style="font-size: 1.5rem;"></i>
                        <div>
                            <strong>Por favor completa todos los campos</strong>
                        </div>
                    </div>
                `;

        document.body.appendChild(errorNotification);

        setTimeout(() => {
            errorNotification.style.animation = 'slideOut 0.5s ease forwards';
            setTimeout(() => {
                errorNotification.remove();
            }, 500);
        }, 3000);
    }
}

// ============================================
// SOCIAL MEDIA ALERT
// ============================================
function showSocialAlert(platform) {
    const notification = document.createElement('div');
    notification.style.cssText = `
                position: fixed;
                bottom: 30px;
                left: 50%;
                transform: translateX(-50%);
                background: #1a1a1a;
                color: white;
                padding: 15px 30px;
                border-radius: 50px;
                box-shadow: 0 10px 40px rgba(0,0,0,0.3);
                z-index: 9999;
                animation: slideUp 0.5s ease;
            `;
    notification.innerHTML = `
                <i class="fab fa-${platform.toLowerCase()} me-2"></i>
                Síguenos en ${platform} @DiNapole
            `;

    document.body.appendChild(notification);

    if (!document.getElementById('slideUpAnimation')) {
        const style = document.createElement('style');
        style.id = 'slideUpAnimation';
        style.textContent = `
                    @keyframes slideUp {
                        from {
                            transform: translateX(-50%) translateY(100px);
                            opacity: 0;
                        }
                        to {
                            transform: translateX(-50%) translateY(0);
                            opacity: 1;
                        }
                    }
                    @keyframes slideDown {
                        from {
                            transform: translateX(-50%) translateY(0);
                            opacity: 1;
                        }
                        to {
                            transform: translateX(-50%) translateY(100px);
                            opacity: 0;
                        }
                    }
                `;
        document.head.appendChild(style);
    }

    setTimeout(() => {
        notification.style.animation = 'slideDown 0.5s ease forwards';
        setTimeout(() => {
            notification.remove();
        }, 500);
    }, 3000);
}

// ============================================
// NAVBAR LINK SMOOTH SCROLL
// ============================================
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        scrollToSection(targetId);

        // Close mobile menu if open
        const navbarCollapse = document.getElementById('navbarNav');
        if (navbarCollapse.classList.contains('show')) {
            const bsCollapse = new bootstrap.Collapse(navbarCollapse);
            bsCollapse.hide();
        }
    });
});

// ============================================
// BUTTON RIPPLE EFFECT
// ============================================
document.querySelectorAll('.btn-custom, .btn-order').forEach(button => {
    button.addEventListener('click', function (e) {
        const rect = this.getBoundingClientRect();
        const ripple = document.createElement('span');

        ripple.style.cssText = `
                    position: absolute;
                    border-radius: 50%;
                    background: rgba(255, 255, 255, 0.5);
                    transform: scale(0);
                    animation: ripple 0.6s linear;
                    pointer-events: none;
                `;

        const size = Math.max(rect.width, rect.height);
        ripple.style.width = ripple.style.height = `${size}px`;
        ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
        ripple.style.top = `${e.clientY - rect.top - size / 2}px`;

        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple animation
if (!document.getElementById('rippleAnimation')) {
    const style = document.createElement('style');
    style.id = 'rippleAnimation';
    style.textContent = `
                @keyframes ripple {
                    to {
                        transform: scale(4);
                        opacity: 0;
                    }
                }
            `;
    document.head.appendChild(style);
}


console.log('🍕 DiNapole loaded successfully!');

