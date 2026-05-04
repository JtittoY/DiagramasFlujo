const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);
const addClass = (el, ...classes) => el?.classList.add(...classes);
const removeClass = (el, ...classes) => el?.classList.remove(...classes);
const hasClass = (el, className) => el?.classList.contains(className);

export function configurarAcordeon() {
    const contenedorAcordeon = $('#conceptos');
    if (!contenedorAcordeon) return;

    contenedorAcordeon.addEventListener('click', (e) => {
        const cabecera = e.target.closest('.cabecera-acordeon');
        if (!cabecera) return;

        const itemAcordeon = cabecera.parentElement;
        const contenido = itemAcordeon.querySelector('.contenido-acordeon');
        const icono = cabecera.querySelector('.icono-acordeon');
        const estaAbierto = !hasClass(contenido, 'hidden');

        $$('.contenido-acordeon').forEach(c => {
            addClass(c, 'hidden');
            c.style.maxHeight = '0';
        });
        $$('.cabecera-acordeon').forEach(c => {
            c.setAttribute('aria-expanded', 'false');
        });
        $$('.icono-acordeon').forEach(i => {
            i.style.transform = 'rotate(0deg)';
        });

        if (!estaAbierto) {
            removeClass(contenido, 'hidden');
            contenido.style.maxHeight = contenido.scrollHeight + 'px';
            cabecera.setAttribute('aria-expanded', 'true');
            if (icono) {
                icono.style.transform = 'rotate(180deg)';
            }
        }
    });

    $$('.cabecera-acordeon').forEach(cabecera => {
        cabecera.setAttribute('aria-expanded', 'false');
    });
}
