// ========================================
// MENÚ RESPONSIVE
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    // Crear botón hamburguesa si no existe
    const nav = document.querySelector('nav');
    const navUl = document.querySelector('nav ul');
    
    // Crear botón hamburguesa
    const menuToggle = document.createElement('button');
    menuToggle.className = 'menu-toggle';
    menuToggle.innerHTML = '☰';
    menuToggle.setAttribute('aria-label', 'Abrir menú');
    
    // Insertar botón antes del nav ul
    nav.insertBefore(menuToggle, navUl);
    
    // Toggle del menú
    menuToggle.addEventListener('click', function() {
        navUl.classList.toggle('nav-open');
        menuToggle.innerHTML = navUl.classList.contains('nav-open') ? '✕' : '☰';
        menuToggle.setAttribute('aria-label', 
            navUl.classList.contains('nav-open') ? 'Cerrar menú' : 'Abrir menú'
        );
    });
    
    // Cerrar menú al hacer click en un enlace (móvil)
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navUl.classList.remove('nav-open');
            menuToggle.innerHTML = '☰';
            menuToggle.setAttribute('aria-label', 'Abrir menú');
        });
    });
    
    // Cerrar menú al redimensionar ventana
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            navUl.classList.remove('nav-open');
            menuToggle.innerHTML = '☰';
        }
    });
});

// ========================================
// EFECTOS DE SCROLL
// ========================================

// Header con efecto al hacer scroll
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.classList.add('header-scrolled');
    } else {
        header.classList.remove('header-scrolled');
    }
});

// Animación de elementos al entrar en viewport
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observar elementos para animar
document.addEventListener('DOMContentLoaded', function() {
    const elementsToAnimate = document.querySelectorAll('.libro-item, .noticia-item, .hero');
    elementsToAnimate.forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });
});

// Smooth scroll para enlaces internos
document.addEventListener('DOMContentLoaded', function() {
    const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');
    smoothScrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

