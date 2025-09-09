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

// ========================================
// MODAL/POPUP PARA LIBROS
// ========================================

// Datos de los libros (puedes expandir esta información)
const librosData = {
    
    'canto-yo-y-la-montana-baila': {
        titulo: 'Canto yo y la montaña baila',
        autor: 'Irene Solà',
        genero: 'Novela',
        imagen: 'canto.jpeg',
        sinopsis: 'Una novela poética que conecta la naturaleza con las emociones humanas a través de relatos que danzan entre la realidad y la magia.',
        año: '2019',
        paginas: '208',
        editorial: 'Anagrama',
        disponible: true
    },
    'frankenstein': {
        titulo: 'Frankenstein',
        autor: 'Mary Shelley',
        genero: 'Novela',
        imagen: 'frankenstein.jpg',
        sinopsis: 'La historia clásica de Victor Frankenstein y su creación, una reflexión sobre la ciencia, la humanidad y las consecuencias de jugar a ser Dios.',
        año: '1818',
        paginas: '280',
        editorial: 'Clásica',
        disponible: true
    },
    'formas-breves': {
        titulo: 'Formas Breves',
        autor: 'Ricardo Piglia',
        genero: 'Ensayo',
        imagen: 'formas.jpg',
        sinopsis: 'Una colección de reflexiones sobre literatura, escritura y narración que explora las formas más condensadas del arte literario.',
        año: '2000',
        paginas: '160',
        editorial: 'Temas de Hoy',
        disponible: true
    },
    'la-vegetariana': {
        titulo: 'La vegetariana',
        autor: 'Han Kang',
        genero: 'Novela',
        imagen: 'la-vegetariana.jpg',
        sinopsis: 'Una poderosa novela sobre una mujer que desafía las expectativas sociales al decidir dejar de comer carne, desencadenando una serie de eventos que exponen la violencia y opresión en la sociedad coreana.',
        año: '2007',
        paginas: '184',
        editorial: 'Rata',
        disponible: true
    }
};

// Crear modal
function createModal() {
    const modal = document.createElement('div');
    modal.id = 'libro-modal';
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="modal-close">&times;</span>
            <div class="modal-body">
                <div class="modal-imagen">
                    <img id="modal-img" src="" alt="">
                </div>
                <div class="modal-info">
                    <h2 id="modal-titulo"></h2>
                    <p class="modal-autor">Por <span id="modal-autor"></span></p>
                    <p class="modal-detalles">
                        <strong>Género:</strong> <span id="modal-genero"></span><br>
                        <strong>Año:</strong> <span id="modal-año"></span><br>
                        <strong>Páginas:</strong> <span id="modal-paginas"></span><br>
                        <strong>Editorial:</strong> <span id="modal-editorial"></span>
                    </p>
                    <div class="modal-sinopsis">
                        <h3>Sinopsis</h3>
                        <p id="modal-sinopsis-texto"></p>
                    </div>
                    <div class="modal-acciones">
                        <audio controls>
                        <source src="/audio/Audio.mp3" type="audio/mpeg" />
                        Tu navegador no soporta audio.
                        </audio>
                        
                    </div>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    return modal;
}

// Inicializar modal
document.addEventListener('DOMContentLoaded', function() {
    const modal = createModal();
    const modalClose = modal.querySelector('.modal-close');
    
    // Agregar event listeners a los enlaces de libros
   const bookLinks = document.querySelectorAll('.libro-info h3 a, .mes h3 a');
    bookLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const bookId = this.getAttribute('href').replace('.html', '');
            openModal(bookId);
        });
    });
    
    // Cerrar modal
    modalClose.addEventListener('click', closeModal);
    
    // Cerrar modal al hacer click fuera
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Cerrar modal con tecla Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('modal-open')) {
            closeModal();
        }
    });
    
    // Funciones del modal
    function openModal(bookId) {
        const libro = librosData[bookId];
        if (!libro) return;
        
        // Rellenar información
        document.getElementById('modal-img').src = libro.imagen;
        document.getElementById('modal-img').alt = libro.titulo;
        document.getElementById('modal-titulo').textContent = libro.titulo;
        document.getElementById('modal-autor').textContent = libro.autor;
        document.getElementById('modal-genero').textContent = libro.genero;
        document.getElementById('modal-año').textContent = libro.año;
        document.getElementById('modal-paginas').textContent = libro.paginas;
        document.getElementById('modal-editorial').textContent = libro.editorial;
        document.getElementById('modal-sinopsis-texto').textContent = libro.sinopsis;
        
        // Mostrar modal
        modal.classList.add('modal-open');
        document.body.style.overflow = 'hidden'; // Prevenir scroll del body
    }
    
    function closeModal() {
        modal.classList.remove('modal-open');
        document.body.style.overflow = 'auto'; // Restaurar scroll del body
    }
    
    // Event listeners para botones del modal
    document.getElementById('btn-escuchar').addEventListener('click', function() {
        alert('¡Próximamente! Función de audiolibro en desarrollo.');
    });
    
    //document.getElementById('btn-favorito').addEventListener('click', function() {
        // const btn = this;
        // if (btn.textContent.includes('♡')) {
//             btn.innerHTML = '♥ Agregado a Favoritos';
//             btn.style.backgroundColor = '#e74c3c';
//         } else {
//             btn.innerHTML = '♡ Agregar a Favoritos';
//             btn.style.backgroundColor = '#95a5a6';
//         }
//     });
});