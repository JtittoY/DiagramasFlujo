import { configurarTema } from './tema.js'
import { configurarNavegacion, configurarPestanas, configurarAnimacionesScroll } from './navegacion.js'
import { configurarEjemplosInteractivos } from './simuladores.js'
import { configurarQuiz } from './quiz.js'
import { configurarAcordeon } from './acordeon.js'

import '../css/custom.css'

function inicializarApp() {
    configurarTema();
    configurarNavegacion();
    configurarAcordeon();
    configurarPestanas();
    configurarEjemplosInteractivos();
    configurarQuiz();
    configurarAnimacionesScroll();
}

document.addEventListener('DOMContentLoaded', inicializarApp);
