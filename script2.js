// ============================================
// DiNapole | Vegan Pizza - JavaScript
// ===========================================



// ============================================
// LOADING SCREEN
// ============================================
window.addEventListener('load', function () {
    const loader = document.getElementById('loader');
    if (loader) {
        setTimeout(() => {
            loader.classList.add('hidden');
        }, 1500);
    }
});

// ============================================
// PARTICLE SYSTEM
// ============================================
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;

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

document.addEventListener('DOMContentLoaded', function () {
    const sections = document.querySelectorAll('.section-title, .reservation-form, .menu-card');
    sections.forEach(section => observer.observe(section));

    // Fecha mínima para reservas = hoy
    const dateInput = document.getElementById('date');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }
});

// ============================================
// NAVBAR SCROLL EFFECT
// ============================================
window.addEventListener('scroll', function () {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    const currentScroll = window.pageYOffset;
    if (currentScroll > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ============================================
//  SCROLL TO SECTION (para usar con onclick)
// ============================================
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    return false; // Prevenir comportamiento default del link
}

// ============================================
// 🎁 SHOW SPECIAL OFFER MODAL (para onclick)
// ============================================
function showSpecialOffer() {
    if (typeof bootstrap !== 'undefined') {
        const modalEl = document.getElementById('offerModal');
        if (modalEl) {
            const offerModal = new bootstrap.Modal(modalEl);
            offerModal.show();
        }
    } else {
        alert('⚠️ Modal no disponible. Por favor recarga la página.');
    }
}

// ============================================
//  ADD TO ORDER - CON alert() Y CAPTURA SIMPLE
// ============================================
function addToOrder(pizzaName) {
    // ✅ Captura del dato y alerta nativa
    alert(`✅ ¡"${pizzaName}" ha sido añadido a tu pedido!\n\n🛒 Tu pedido se está preparando...`);
    console.log(`📦 Pedido agregado: ${pizzaName} - ${new Date().toLocaleTimeString()}`);
}

// ============================================
// RESERVATION FORM - CON alert() Y CAPTURA DE DATOS
// ============================================
function handleReservation(event) {
    event.preventDefault(); // Evitar recarga del formulario

    // ✅ CAPTURA DE DATOS DEL FORMULARIO
    const formData = {
        name: document.getElementById('name')?.value.trim() || '',
        email: document.getElementById('email')?.value.trim() || '',
        phone: document.getElementById('phone')?.value.trim() || '',
        date: document.getElementById('date')?.value || '',
        time: document.getElementById('time')?.value || '',
        guests: document.getElementById('guests')?.value || '2',
        notes: document.getElementById('notes')?.value.trim() || ''
    };

    // ✅ VALIDACIÓN CON alert() NATIVO
    if (!formData.name || !formData.date || !formData.time) {
        alert('❌ Por favor completa los campos obligatorios:\n• Nombre\n• Fecha\n• Hora');
        return;
    }

    const guestsNum = parseInt(formData.guests);
    if (guestsNum < 1 || guestsNum > 20) {
        alert('⚠️ El número de comensales debe estar entre 1 y 20 personas.');
        return;
    }

    // ✅ FORMATEAR FECHA PARA MOSTRAR
    const dateObj = new Date(formData.date);
    const formattedDate = dateObj.toLocaleDateString('es-ES', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    //  ALERTA DE CONFIRMACIÓN DETALLADA
    const confirmationMessage = `
🎉 ¡RESERVA CONFIRMADA! 🎉
━━━━━━━━━━━━━━━━━━━━━━
👤 Nombre: ${formData.name}
📧 Email: ${formData.email || 'No proporcionado'}
📱 Teléfono: ${formData.phone || 'No proporcionado'}
📅 Fecha: ${formattedDate}
🕐 Hora: ${formData.time}
👥 Personas: ${formData.guests}
📝 Notas: ${formData.notes || 'Ninguna'}
━━━━━━━━━━━━━━━━━━━━━━
🍕 ¡Te esperamos en DiNapole!
    `.trim();

    alert(confirmationMessage);

    // ✅ RESET DEL FORMULARIO
    const form = document.getElementById('bookingForm');
    if (form) form.reset();

    // ✅ LOG PARA DEBUGGING
    console.log('📋 Reserva registrada:', formData);
}

// ============================================
//  SOCIAL MEDIA ALERT - CON alert() SIMPLE
// ============================================
function showSocialAlert(platform) {
    const handles = {
        'Instagram': '@DiNapole',
        'Facebook': '/DiNapoleVegan',
        'Twitter': '@DiNapolePizza',
        'TikTok': '@DiNapolePizza'
    };

    const handle = handles[platform] || '@DiNapole';

    alert(`📲 ¡Síguenos en ${platform}!\n\n🔗 ${handle}\n\n#VeganPizza #DiNapole #ComidaSaludable`);
    console.log(`🔗 Red social: ${platform} - ${handle}`);
}

// ============================================
//  BUTTON RIPPLE EFFECT (mantenido)
// ============================================
document.addEventListener('DOMContentLoaded', function () {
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

    // Agregar animación ripple si no existe
    if (!document.getElementById('rippleAnimation')) {
        const style = document.createElement('style');
        style.id = 'rippleAnimation';
        style.textContent = `
            @keyframes ripple {
                to { transform: scale(4); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
});

//=============================================
// Modificar texto con JS
//=============================================

document.getElementsByClassName("navbar-brand-subtitle")[0].innerHTML = "Vegan Pizza";

// ============================================
// CLEANUP: Eliminar partículas al cerrar página (opcional)
// ============================================
window.addEventListener('beforeunload', function () {
    const particles = document.getElementById('particles');
    if (particles) particles.innerHTML = '';
});

// ============================================
//  MENSAJE FINAL EN CONSOLA
// ============================================
console.log('🍕 DiNapole | Vegan Pizza - JavaScript cargado correctamente!');
console.log('✨ Funciones disponibles: addToOrder(), handleReservation(), scrollToSection(), showSpecialOffer(), showSocialAlert()');