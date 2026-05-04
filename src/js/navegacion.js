const $ = (selector) => document.querySelector(selector);
const hasClass = (el, className) => el?.classList.contains(className);
const toggleClass = (el, className) => el?.classList.toggle(className);
const removeClass = (el, ...classes) => el?.classList.remove(...classes);

export function configurarNavegacion() {
    const menuHamburguesa = $('#menuHamburguesa');
    const menuNav = $('#menuNav');
    const navegacion = $('#navegacion');

    if (!menuHamburguesa || !menuNav) return;

    menuHamburguesa.addEventListener('click', () => {
        const isOpen = hasClass(menuNav, 'activo');
        toggleClass(menuNav, 'activo');
        toggleClass(menuHamburguesa, 'activo');
        menuHamburguesa.setAttribute('aria-expanded', !isOpen);
    });

    menuNav.addEventListener('click', (e) => {
        if (e.target.tagName === 'A') {
            removeClass(menuNav, 'activo');
            removeClass(menuHamburguesa, 'activo');
            menuHamburguesa.setAttribute('aria-expanded', 'false');
        }
    });

    let scrollTimeout;
    window.addEventListener('scroll', () => {
        if (scrollTimeout) return;
        scrollTimeout = setTimeout(() => {
            navegacion.style.boxShadow = window.scrollY > 100
                ? '0 4px 20px rgba(0, 0, 0, 0.15)'
                : '0 4px 6px rgba(0, 0, 0, 0.1)';
            scrollTimeout = null;
        }, 50);
    });
}

export function configurarPestanas() {
    const pestanas = document.querySelectorAll('.pestana');
    const contenidosPestana = document.querySelectorAll('.contenido-pestana');

    pestanas.forEach(pestana => {
        pestana.addEventListener('click', () => {
            const ejemploId = pestana.getAttribute('data-ejemplo');

            pestanas.forEach(p => {
                p.classList.remove('bg-edu-accent', 'text-white', 'shadow-md');
                p.classList.add('bg-edu-paper', 'dark:bg-edu-dark-surface', 'text-edu-secondary', 'dark:text-gray-300');
            });
            contenidosPestana.forEach(c => {
                c.classList.add('hidden');
                c.classList.remove('activo');
            });

            pestana.classList.remove('bg-edu-paper', 'dark:bg-edu-dark-surface', 'text-edu-secondary', 'dark:text-gray-300');
            pestana.classList.add('bg-edu-accent', 'text-white', 'shadow-md');

            const contenidoActivo = document.getElementById(ejemploId);
            if (contenidoActivo) {
                contenidoActivo.classList.remove('hidden');
                contenidoActivo.classList.add('activo');
            }
        });
    });
}

export function configurarAnimacionesScroll() {
    const observador = new IntersectionObserver((entradas) => {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                entrada.target.style.opacity = '1';
                entrada.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });

    const elementos = document.querySelectorAll('.bg-edu-paper, .item-acordeon, .tarjeta-simbolo, .tarjeta-estructura');
    elementos.forEach(elemento => {
        elemento.style.opacity = '0';
        elemento.style.transform = 'translateY(30px)';
        elemento.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observador.observe(elemento);
    });
}

export function scrollSuave(objetivo) {
    const elemento = document.querySelector(objetivo);
    if (elemento) {
        elemento.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}
