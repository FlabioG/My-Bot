document.addEventListener('DOMContentLoaded', () => {
    
    // 1. LOADER
    const loader = document.getElementById('loader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => loader.style.display = 'none', 800);
        }, 2000); // 2 segundos de carga para lucir la animación
    });

    // 2. NAVBAR SCROLL EFFECT
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. BUSCADOR FUNCIONAL (Simulado)
    const searchInput = document.getElementById('main-search');
    const cards = document.querySelectorAll('.service-card');

    searchInput.addEventListener('input', (e) => {
        const value = e.target.value.toLowerCase();
        cards.forEach(card => {
            const title = card.querySelector('h3').innerText.toLowerCase();
            const text = card.querySelector('p').innerText.toLowerCase();
            if (title.includes(value) || text.includes(value)) {
                card.style.display = 'block';
                card.style.animation = 'fadeIn 0.5s ease forwards';
            } else {
                card.style.display = 'none';
            }
        });
    });

    // 4. ANIMACIONES AL HACER SCROLL (Intersection Observer)
    const observerOptions = { threshold: 0.2 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Si es un contador, iniciarlo
                if (entry.target.classList.contains('stat-item')) {
                    startCounter(entry.target.querySelector('.counter'));
                }
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal-scroll, .service-card, .stat-item').forEach(el => {
        observer.observe(el);
    });

    // 5. CONTADORES DE ESTADÍSTICAS
    function startCounter(el) {
        const target = +el.getAttribute('data-target');
        const count = +el.innerText;
        const speed = 200;
        const inc = target / speed;

        if (count < target) {
            el.innerText = Math.ceil(count + inc);
            setTimeout(() => startCounter(el), 1);
        } else {
            el.innerText = target;
        }
    }

    // 6. BOTÓN VOLVER ARRIBA
    const backToTop = document.getElementById('backToTop');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.style.display = 'flex';
        } else {
            backToTop.style.display = 'none';
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // 7. VALIDACIÓN DE FORMULARIO
    const contactForm = document.getElementById('contact-form');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('button');
        const originalText = btn.innerText;
        
        btn.innerText = "Enviando...";
        btn.disabled = true;

        // Simulación de envío
        setTimeout(() => {
            alert('¡Gracias! Nos pondremos en contacto contigo pronto.');
            btn.innerText = originalText;
            btn.disabled = false;
            contactForm.reset();
        }, 1500);
    });
});