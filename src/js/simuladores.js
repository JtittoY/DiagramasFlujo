let pasoActualEjemplo = 0;
let intervaloAnimacion = null;

const createMessage = (type, text) => {
    const colors = {
        error: 'color: #ef4444',
        success: 'color: #10b981; font-weight: bold',
        info: 'color: #6366f1'
    };
    return `<p style="${colors[type] || ''}">${text}</p>`;
};

export function configurarEjemplosInteractivos() {
    const botonEjecutarArea = document.getElementById('ejecutar-area');
    const botonReiniciarArea = document.getElementById('reiniciar-area');

    if (botonEjecutarArea) {
        botonEjecutarArea.addEventListener('click', ejecutarEjemploArea);
    }

    if (botonReiniciarArea) {
        botonReiniciarArea.addEventListener('click', reiniciarEjemploArea);
    }

    const botonParImpar = document.getElementById('ejecutar-par-impar');
    if (botonParImpar) {
        botonParImpar.addEventListener('click', ejecutarEjemploParImpar);
    }

    const botonSuma = document.getElementById('ejecutar-suma');
    if (botonSuma) {
        botonSuma.addEventListener('click', ejecutarEjemploSuma);
    }

    const botonMayor = document.getElementById('ejecutar-mayor');
    if (botonMayor) {
        botonMayor.addEventListener('click', ejecutarEjemploMayor);
    }

    const botonTabla = document.getElementById('ejecutar-tabla');
    if (botonTabla) {
        botonTabla.addEventListener('click', ejecutarEjemploTabla);
    }

    const botonesAnimar = document.querySelectorAll('.boton-animar');
    botonesAnimar.forEach(boton => {
        boton.addEventListener('click', () => {
            const estructura = boton.getAttribute('data-estructura');
            animarEstructura(estructura, boton);
        });
    });
}

function ejecutarEjemploArea() {
    const radio = parseFloat(document.getElementById('input-radio').value);
    const salida = document.getElementById('salida-area');
    const pasos = document.querySelectorAll('#area-circulo .paso-diagrama');

    if (isNaN(radio) || radio <= 0) {
        salida.innerHTML = '<p style="color: #ef4444;">[Error] Por favor ingrese un radio valido (mayor a 0)</p>';
        return;
    }

    pasoActualEjemplo = 0;
    salida.innerHTML = '<p>[Ejecutando] Iniciando ejecucion paso a paso...</p>';

    pasos.forEach(paso => paso.classList.remove('activo'));

    const mensajesPasos = [
        'Paso 1: Inicio del algoritmo',
        'Paso 2: Flujo hacia lectura de datos',
        `Paso 3: Leer radio = ${radio}`,
        'Paso 4: Flujo hacia calculo',
        `Paso 5: Calcular area = 3.1416 x ${radio} x ${radio}`,
        'Paso 6: Flujo hacia salida',
        `Paso 7: Mostrar area = ${(3.1416 * radio * radio).toFixed(2)}`,
        'Paso 8: Flujo hacia fin',
        'Paso 9: Fin del algoritmo'
    ];

    let pasoIndex = 0;

    intervaloAnimacion = setInterval(() => {
        if (pasoIndex < pasos.length) {
            pasos[pasoIndex].classList.add('activo');
            salida.innerHTML += `<p>${mensajesPasos[pasoIndex]}</p>`;
            salida.scrollTop = salida.scrollHeight;
            pasoIndex++;
        } else {
            clearInterval(intervaloAnimacion);
            salida.innerHTML += `<p style="color: #10b981; font-weight: bold;">[Resultado] El area del circulo es ${(3.1416 * radio * radio).toFixed(2)} unidades cuadradas</p>`;
        }
    }, 800);
}

function reiniciarEjemploArea() {
    if (intervaloAnimacion) {
        clearInterval(intervaloAnimacion);
    }
    const pasos = document.querySelectorAll('#area-circulo .paso-diagrama');
    pasos.forEach(paso => paso.classList.remove('activo'));
    document.getElementById('salida-area').innerHTML = '<p class="text-gray-500">Presiona "Ejecutar" para comenzar la simulacion</p>';
}

let intervaloParImpar;
function ejecutarEjemploParImpar() {
    const numero = parseInt(document.getElementById('input-numero').value);
    const salida = document.getElementById('salida-par-impar');
    const contenedor = document.getElementById('par-impar');

    if (isNaN(numero)) {
        salida.innerHTML = '<p style="color: #ef4444;">[Error] Por favor ingrese un numero valido</p>';
        return;
    }

    if (intervaloParImpar) clearInterval(intervaloParImpar);
    contenedor.querySelectorAll('.paso-diagrama').forEach(p => p.classList.remove('activo'));

    const resto = numero % 2;
    const esPar = resto === 0;
    const rama = esPar ? 'par' : 'impar';

    salida.innerHTML = '<p>[Ejecutando] Iniciando ejecucion paso a paso...</p>';

    const pasos = [
        { paso: '1', msg: 'Paso 1: Inicio del algoritmo' },
        { paso: '2', msg: 'Paso 2: Flujo hacia entrada' },
        { paso: '3', msg: `Paso 3: Leer num = ${numero}` },
        { paso: '4', msg: 'Paso 4: Flujo hacia decision' },
        { paso: '5', msg: `Paso 5: num % 2 = ${resto}. Es igual a 0? ${esPar ? 'Si' : 'No'}` },
        { paso: `6-${rama}`, msg: `Paso 6: Rama ${esPar ? 'Verdadera' : 'Falsa'}` },
        { paso: `7-${rama}`, msg: `Paso 7: Mostrar "${esPar ? 'PAR' : 'IMPAR'}"` },
        { paso: '8', msg: 'Paso 8: Fin del algoritmo' }
    ];

    let i = 0;
    intervaloParImpar = setInterval(() => {
        if (i < pasos.length) {
            const p = pasos[i];
            contenedor.querySelectorAll(`[data-paso="${p.paso}"]`).forEach(el => el.classList.add('activo'));
            salida.innerHTML += `<p>${p.msg}</p>`;
            salida.scrollTop = salida.scrollHeight;
            i++;
        } else {
            clearInterval(intervaloParImpar);
            salida.innerHTML += `<p style="color: ${esPar ? '#10b981' : '#f59e0b'}; font-weight: bold; font-size: 1.2rem;">[Resultado] El numero ${numero} es ${esPar ? 'PAR' : 'IMPAR'}</p>`;
        }
    }, 700);
}

let intervaloSuma;
function ejecutarEjemploSuma() {
    const salida = document.getElementById('salida-suma');
    const progreso = document.getElementById('progreso-suma');
    const contenedor = document.getElementById('suma-1-100');

    if (intervaloSuma) clearInterval(intervaloSuma);
    contenedor.querySelectorAll('.paso-diagrama').forEach(p => p.classList.remove('activo'));

    salida.innerHTML = '<p>Paso 1: Iniciando suma de 1 a 100...</p>';
    progreso.innerHTML = '';

    const pasosIniciales = ['1', '2', '3', '4', '5', '6', '7'];
    let pasoIdx = 0;

    const animarInicio = setInterval(() => {
        if (pasoIdx < 5) {
            contenedor.querySelectorAll(`[data-paso="${pasosIniciales[pasoIdx]}"]`).forEach(el => el.classList.add('activo'));
            if (pasoIdx === 0) salida.innerHTML += '<p>Paso 2: Inicio del algoritmo</p>';
            if (pasoIdx === 1) salida.innerHTML += '<p>Paso 3: suma = 0</p>';
            if (pasoIdx === 2) salida.innerHTML += '<p>Paso 4: FOR: i = 1 hasta 100</p>';
            pasoIdx++;
        } else {
            clearInterval(animarInicio);
            let suma = 0;
            let i = 1;
            contenedor.querySelectorAll('[data-paso="6"]').forEach(el => el.classList.add('activo'));
            contenedor.querySelectorAll('[data-paso="7"]').forEach(el => el.classList.add('activo'));
            contenedor.querySelectorAll('[data-paso="8"]').forEach(el => el.classList.add('activo'));

            intervaloSuma = setInterval(() => {
                if (i <= 100) {
                    suma += i;
                    if (i % 10 === 0 || i === 1) {
                        salida.innerHTML += `<p>[Iteracion ${i}] suma = ${suma}</p>`;
                        salida.scrollTop = salida.scrollHeight;
                    }
                    progreso.innerHTML = `<p>Progreso: ${i}/100 | Suma actual: ${suma}</p>`;
                    i++;
                } else {
                    clearInterval(intervaloSuma);
                    contenedor.querySelectorAll('[data-paso="9"]').forEach(el => el.classList.add('activo'));
                    contenedor.querySelectorAll('[data-paso="10"]').forEach(el => el.classList.add('activo'));
                    contenedor.querySelectorAll('[data-paso="11"]').forEach(el => el.classList.add('activo'));
                    salida.innerHTML += '<p>Paso 5: Salida: suma = 5050</p>';
                    salida.innerHTML += `<p style="color: #10b981; font-weight: bold; font-size: 1.2rem;">[Resultado] La suma de 1 a 100 es ${suma}</p>`;
                    progreso.innerHTML = '<p style="color: #10b981;">[Completado] Proceso finalizado</p>';
                }
            }, 30);
        }
    }, 500);
}

let intervaloMayor;
function ejecutarEjemploMayor() {
    const a = parseFloat(document.getElementById('input-a').value);
    const b = parseFloat(document.getElementById('input-b').value);
    const c = parseFloat(document.getElementById('input-c').value);
    const salida = document.getElementById('salida-mayor');
    const contenedor = document.getElementById('mayor-3');

    if (isNaN(a) || isNaN(b) || isNaN(c)) {
        salida.innerHTML = '<p style="color: #ef4444;">[Error] Por favor ingrese tres numeros validos</p>';
        return;
    }

    if (intervaloMayor) clearInterval(intervaloMayor);
    contenedor.querySelectorAll('.paso-diagrama').forEach(p => p.classList.remove('activo'));

    salida.innerHTML = '<p>[Ejecutando] Iniciando comparacion...</p>';

    let mayor, rama;
    if (a >= b && a >= c) {
        mayor = a;
        rama = 'a';
    } else if (b >= c) {
        mayor = b;
        rama = 'b';
    } else {
        mayor = c;
        rama = 'c';
    }

    const pasos = [
        { paso: '1', msg: 'Paso 1: Inicio del algoritmo' },
        { paso: '2', msg: 'Paso 2: Flujo hacia entrada' },
        { paso: '3', msg: `Paso 3: Leer A=${a}, B=${b}, C=${c}` },
        { paso: '4', msg: 'Paso 4: Flujo hacia decision' },
        { paso: '5', msg: `Paso 5: A >= B Y A >= C? ${rama === 'a' ? 'Si' : 'No'}` }
    ];

    if (rama === 'a') {
        pasos.push({ paso: '6-a', msg: 'Paso 6: Rama Verdadera' });
        pasos.push({ paso: '7-a', msg: 'Paso 7: mayor = A' });
        pasos.push({ paso: '8-a', msg: 'Paso 8: Hacia convergencia' });
    } else {
        pasos.push({ paso: '6-bc', msg: 'Paso 6: Rama Falsa' });
        pasos.push({ paso: '7-bc', msg: `Paso 7: B >= C? ${rama === 'b' ? 'Si' : 'No'}` });
        if (rama === 'b') {
            pasos.push({ paso: '8-b', msg: 'Paso 8: Rama Verdadera' });
            pasos.push({ paso: '9-b', msg: 'Paso 9: mayor = B' });
        } else {
            pasos.push({ paso: '8-c', msg: 'Paso 8: Rama Falsa' });
            pasos.push({ paso: '9-c', msg: 'Paso 9: mayor = C' });
        }
    }
    pasos.push({ paso: '10', msg: 'Paso 10: Convergencia' });
    pasos.push({ paso: '11', msg: `Paso 11: mayor = ${mayor}` });
    pasos.push({ paso: '12', msg: 'Paso 12: Flujo hacia fin' });
    pasos.push({ paso: '13', msg: 'Paso 13: Fin del algoritmo' });

    let i = 0;
    intervaloMayor = setInterval(() => {
        if (i < pasos.length) {
            const p = pasos[i];
            contenedor.querySelectorAll(`[data-paso="${p.paso}"]`).forEach(el => el.classList.add('activo'));
            salida.innerHTML += `<p>${p.msg}</p>`;
            salida.scrollTop = salida.scrollHeight;
            i++;
        } else {
            clearInterval(intervaloMayor);
            salida.innerHTML += `<p class="text-green-500 dark:text-green-400 font-bold text-xl">[Resultado] El numero mayor es: ${mayor}</p>`;
        }
    }, 600);
}

let intervaloTabla;
function ejecutarEjemploTabla() {
    const numero = parseInt(document.getElementById('input-tabla').value);
    const salida = document.getElementById('salida-tabla');
    const contenedor = document.getElementById('tabla-multiplicar');

    if (isNaN(numero) || numero < 1 || numero > 20) {
        salida.innerHTML = '<p class="text-red-500 dark:text-red-400">[Error] Por favor ingrese un numero entre 1 y 20</p>';
        return;
    }

    if (intervaloTabla) clearInterval(intervaloTabla);
    contenedor.querySelectorAll('.paso-diagrama').forEach(p => p.classList.remove('activo'));

    salida.innerHTML = '<p>Paso 1: Iniciando tabla de multiplicar...</p>';

    const pasosIniciales = ['1', '2', '3', '4', '5'];
    let pasoIdx = 0;

    const animarInicio = setInterval(() => {
        if (pasoIdx < 5) {
            contenedor.querySelectorAll(`[data-paso="${pasosIniciales[pasoIdx]}"]`).forEach(el => el.classList.add('activo'));
            if (pasoIdx === 0) salida.innerHTML += '<p>Paso 2: Inicio del algoritmo</p>';
            if (pasoIdx === 2) salida.innerHTML += `<p>Paso 3: Leer numero = ${numero}</p>`;
            if (pasoIdx === 4) salida.innerHTML += '<p>Paso 4: FOR: i = 1 hasta 10</p>';
            pasoIdx++;
        } else {
            clearInterval(animarInicio);
            contenedor.querySelectorAll('[data-paso="6"]').forEach(el => el.classList.add('activo'));
            contenedor.querySelectorAll('[data-paso="7"]').forEach(el => el.classList.add('activo'));
            contenedor.querySelectorAll('[data-paso="8"]').forEach(el => el.classList.add('activo'));
            contenedor.querySelectorAll('[data-paso="9"]').forEach(el => el.classList.add('activo'));
            contenedor.querySelectorAll('[data-paso="10"]').forEach(el => el.classList.add('activo'));

            salida.innerHTML += `<p class="font-bold text-indigo-500 dark:text-indigo-400">Tabla de multiplicar del ${numero}</p><p class="text-gray-500 dark:text-gray-400">------------------------</p>`;

            let i = 1;
            intervaloTabla = setInterval(() => {
                if (i <= 10) {
                    const resultado = numero * i;
                    salida.innerHTML += `<p>${numero} x ${i} = ${resultado}</p>`;
                    salida.scrollTop = salida.scrollHeight;
                    i++;
                } else {
                    clearInterval(intervaloTabla);
                    contenedor.querySelectorAll('[data-paso="11"]').forEach(el => el.classList.add('activo'));
                    salida.innerHTML += `<p class="text-gray-500 dark:text-gray-400">------------------------</p><p class="text-green-500 dark:text-green-400">Paso 5: Tabla finalizada</p>`;
                }
            }, 200);
        }
    }, 500);
}

function animarEstructura(estructura, boton) {
    const textoOriginal = boton.textContent;
    boton.textContent = 'Animando...';
    boton.disabled = true;

    setTimeout(() => {
        boton.textContent = textoOriginal;
        boton.disabled = false;
        alert(`Animacion de ${estructura} completada. En una version completa, aqui se animaria el flujo del diagrama.`);
    }, 2000);
}
