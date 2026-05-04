let preguntaActualQuiz = 1;
let respuestasCorrectasQuiz = 0;

export function configurarQuiz() {
    const opcionesQuiz = document.querySelectorAll('.opcion-quiz');
    const botonSiguiente = document.querySelector('.boton-siguiente-quiz');
    const botonReiniciar = document.querySelector('.boton-reiniciar-quiz');

    if (botonSiguiente) {
        botonSiguiente.disabled = true;
    }
    opcionesQuiz.forEach(opcion => {
        opcion.addEventListener('click', () => {
            verificarRespuestaQuiz(opcion);
        });
    });

    if (botonSiguiente) {
        botonSiguiente.addEventListener('click', siguientePreguntaQuiz);
    }

    if (botonReiniciar) {
        botonReiniciar.addEventListener('click', reiniciarQuiz);
    }
}

function verificarRespuestaQuiz(opcionSeleccionada) {
    const preguntaActual = document.querySelector('.pregunta-quiz.activa');
    const opciones = preguntaActual.querySelectorAll('.opcion-quiz');
    const retroalimentacion = preguntaActual.querySelector('.retroalimentacion-quiz');
    const botonSiguiente = document.querySelector('.boton-siguiente-quiz');
    const esCorrecta = opcionSeleccionada.getAttribute('data-correcta') === 'true';

    opciones.forEach(opcion => {
        opcion.disabled = true;

        if (opcion.getAttribute('data-correcta') === 'true') {
            opcion.classList.add('bg-emerald-100', 'dark:bg-emerald-900/30', 'border-emerald-500', 'text-emerald-700', 'dark:text-emerald-300');
            opcion.classList.remove('border-gray-200', 'dark:border-gray-700');
        }
    });

    if (!esCorrecta) {
        opcionSeleccionada.classList.add('bg-red-100', 'dark:bg-red-900/30', 'border-red-500', 'text-red-700', 'dark:text-red-300');
        opcionSeleccionada.classList.remove('border-gray-200', 'dark:border-gray-700');
        retroalimentacion.innerHTML = '<p class="text-red-600 dark:text-red-400 font-medium flex items-center gap-2"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> Incorrecto. La respuesta correcta está marcada en verde.</p>';
    } else {
        respuestasCorrectasQuiz++;
        retroalimentacion.innerHTML = '<p class="text-emerald-600 dark:text-emerald-400 font-medium flex items-center gap-2"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> ¡Correcto! Excelente respuesta.</p>';
    }

    botonSiguiente.disabled = false;
}

function siguientePreguntaQuiz() {
    const preguntaActual = document.querySelector('.pregunta-quiz.activa');
    const siguientePregunta = preguntaActual.nextElementSibling;
    const botonSiguiente = document.querySelector('.boton-siguiente-quiz');

    preguntaActual.classList.remove('activa');
    preguntaActual.classList.add('hidden');

    if (siguientePregunta && siguientePregunta.classList.contains('pregunta-quiz')) {
        siguientePregunta.classList.remove('hidden');
        siguientePregunta.classList.add('activa');
        botonSiguiente.disabled = true;
        preguntaActualQuiz++;
    } else {
        mostrarResultadoQuiz();
    }
}

function mostrarResultadoQuiz() {
    const navegacionQuiz = document.querySelector('.navegacion-quiz');
    const resultadoQuiz = document.querySelector('.resultado-quiz');
    const puntuacionFinal = document.querySelector('.puntuacion-final');

    navegacionQuiz.style.display = 'none';
    resultadoQuiz.classList.remove('hidden');
    resultadoQuiz.classList.add('activo');

    const porcentaje = (respuestasCorrectasQuiz / 5) * 100;
    let mensaje = '';
    let calificacion = '';

    if (porcentaje === 100) {
        mensaje = 'Excelente. Dominas completamente los diagramas de flujo.';
        calificacion = 'Sobresaliente';
    } else if (porcentaje >= 80) {
        mensaje = 'Muy bien. Tienes un excelente conocimiento.';
        calificacion = 'Notable';
    } else if (porcentaje >= 60) {
        mensaje = 'Buen trabajo, pero puedes mejorar.';
        calificacion = 'Aprobado';
    } else {
        mensaje = 'Sigue practicando para mejorar tus resultados.';
        calificacion = 'En progreso';
    }

    puntuacionFinal.innerHTML = `
        <p class="text-2xl font-bold text-edu-primary dark:text-white mb-4">${calificacion}</p>
        <p class="text-lg">Obtuviste <strong class="text-indigo-600 dark:text-indigo-400">${respuestasCorrectasQuiz} de 5</strong> respuestas correctas</p>
        <p class="text-lg">Puntuacion: <strong class="text-indigo-600 dark:text-indigo-400">${porcentaje}%</strong></p>
        <p class="mt-2 text-gray-600 dark:text-gray-300">${mensaje}</p>
    `;
}

function reiniciarQuiz() {
    preguntaActualQuiz = 1;
    respuestasCorrectasQuiz = 0;

    const resultadoQuiz = document.querySelector('.resultado-quiz');
    const navegacionQuiz = document.querySelector('.navegacion-quiz');
    resultadoQuiz.classList.remove('activo');
    resultadoQuiz.classList.add('hidden');
    navegacionQuiz.style.display = 'block';

    const preguntas = document.querySelectorAll('.pregunta-quiz');
    preguntas.forEach((pregunta, index) => {
        const opciones = pregunta.querySelectorAll('.opcion-quiz');
        const retroalimentacion = pregunta.querySelector('.retroalimentacion-quiz');

        opciones.forEach(opcion => {
            opcion.disabled = false;
            opcion.classList.remove('bg-emerald-100', 'dark:bg-emerald-900/30', 'border-emerald-500', 'text-emerald-700', 'dark:text-emerald-300', 'bg-red-100', 'dark:bg-red-900/30', 'border-red-500', 'text-red-700', 'dark:text-red-300');
            opcion.classList.add('border-gray-200', 'dark:border-gray-700');
        });

        retroalimentacion.innerHTML = '';

        if (index === 0) {
            pregunta.classList.add('activa');
            pregunta.classList.remove('hidden');
        } else {
            pregunta.classList.remove('activa');
            pregunta.classList.add('hidden');
        }
    });

    const botonSiguiente = document.querySelector('.boton-siguiente-quiz');
    botonSiguiente.disabled = true;
}
