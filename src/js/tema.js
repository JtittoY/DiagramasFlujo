let temaActual = localStorage.getItem('tema') || 'light';

function detectarPreferenciaTema() {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
    }
    return 'light';
}

if (!localStorage.getItem('tema')) {
    temaActual = detectarPreferenciaTema();
    localStorage.setItem('tema', temaActual);
}

export function configurarTema() {
    const botonTema = document.getElementById('botonTema');
    const iconoSol = botonTema.querySelector('.icono-sol');
    const iconoLuna = botonTema.querySelector('.icono-luna');

    if (temaActual === 'dark') {
        document.documentElement.classList.add('dark');
        if (iconoSol) iconoSol.classList.add('hidden');
        if (iconoLuna) iconoLuna.classList.remove('hidden');
    }

    botonTema.addEventListener('click', () => {
        temaActual = temaActual === 'light' ? 'dark' : 'light';
        document.documentElement.classList.toggle('dark');
        localStorage.setItem('tema', temaActual);
        if (iconoSol) iconoSol.classList.toggle('hidden');
        if (iconoLuna) iconoLuna.classList.toggle('hidden');
    });
}
