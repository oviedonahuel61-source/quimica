const elementos = [
    { numero: 1, simbolo: "H", nombre: "Hidrógeno", configuracion: "1s¹" },
    { numero: 2, simbolo: "He", nombre: "Helio", configuracion: "1s²" },
    { numero: 3, simbolo: "Li", nombre: "Litio", configuracion: "[He] 2s¹" },
    { numero: 4, simbolo: "Be", nombre: "Berilio", configuracion: "[He] 2s²" },
    { numero: 5, simbolo: "B", nombre: "Boro", configuracion: "[He] 2s² 2p¹" },
    { numero: 6, simbolo: "C", nombre: "Carbono", configuracion: "[He] 2s² 2p²" },
    { numero: 7, simbolo: "N", nombre: "Nitrógeno", configuracion: "[He] 2s² 2p³" },
    { numero: 8, simbolo: "O", nombre: "Oxígeno", configuracion: "[He] 2s² 2p⁴" },
    { numero: 9, simbolo: "F", nombre: "Flúor", configuracion: "[He] 2s² 2p⁵" },
    { numero: 10, simbolo: "Ne", nombre: "Neón", configuracion: "[He] 2s² 2p⁶" },
    { numero: 11, simbolo: "Na", nombre: "Sodio", configuracion: "[Ne] 3s¹" },
    { numero: 12, simbolo: "Mg", nombre: "Magnesio", configuracion: "[Ne] 3s²" },
    { numero: 13, simbolo: "Al", nombre: "Aluminio", configuracion: "[Ne] 3s² 3p¹" },
    { numero: 14, simbolo: "Si", nombre: "Silicio", configuracion: "[Ne] 3s² 3p²" },
    { numero: 15, simbolo: "P", nombre: "Fósforo", configuracion: "[Ne] 3s² 3p³" },
    { numero: 16, simbolo: "S", nombre: "Azufre", configuracion: "[Ne] 3s² 3p⁴" },
    { numero: 17, simbolo: "Cl", nombre: "Cloro", configuracion: "[Ne] 3s² 3p⁵" },
    { numero: 18, simbolo: "Ar", nombre: "Argón", configuracion: "[Ne] 3s² 3p⁶" },
    { numero: 19, simbolo: "K", nombre: "Potasio", configuracion: "[Ar] 4s¹" },
    { numero: 20, simbolo: "Ca", nombre: "Calcio", configuracion: "[Ar] 4s²" },
    { numero: 21, simbolo: "Sc", nombre: "Escandio", configuracion: "[Ar] 3d¹ 4s²" },
    { numero: 22, simbolo: "Ti", nombre: "Titanio", configuracion: "[Ar] 3d² 4s²" },
    { numero: 23, simbolo: "V", nombre: "Vanadio", configuracion: "[Ar] 3d³ 4s²" },
    { numero: 24, simbolo: "Cr", nombre: "Cromo", configuracion: "[Ar] 3d⁵ 4s¹" },
    { numero: 25, simbolo: "Mn", nombre: "Manganeso", configuracion: "[Ar] 3d⁵ 4s²" },
    { numero: 26, simbolo: "Fe", nombre: "Hierro", configuracion: "[Ar] 3d⁶ 4s²" },
    { numero: 27, simbolo: "Co", nombre: "Cobalto", configuracion: "[Ar] 3d⁷ 4s²" },
    { numero: 28, simbolo: "Ni", nombre: "Níquel", configuracion: "[Ar] 3d⁸ 4s²" },
    { numero: 29, simbolo: "Cu", nombre: "Cobre", configuracion: "[Ar] 3d¹⁰ 4s¹" },
    { numero: 30, simbolo: "Zn", nombre: "Zinc", configuracion: "[Ar] 3d¹⁰ 4s²" },
    { numero: 31, simbolo: "Ga", nombre: "Galio", configuracion: "[Ar] 3d¹⁰ 4s² 4p¹" },
    { numero: 32, simbolo: "Ge", nombre: "Germanio", configuracion: "[Ar] 3d¹⁰ 4s² 4p²" },
    { numero: 33, simbolo: "As", nombre: "Arsénico", configuracion: "[Ar] 3d¹⁰ 4s² 4p³" },
    { numero: 34, simbolo: "Se", nombre: "Selenio", configuracion: "[Ar] 3d¹⁰ 4s² 4p⁴" },
    { numero: 35, simbolo: "Br", nombre: "Bromo", configuracion: "[Ar] 3d¹⁰ 4s² 4p⁵" },
    { numero: 36, simbolo: "Kr", nombre: "Kriptón", configuracion: "[Ar] 3d¹⁰ 4s² 4p⁶" }
];

const posiciones = {
    1: { row: 1, col: 1 }, 2: { row: 1, col: 18 },
    3: { row: 2, col: 1 }, 4: { row: 2, col: 2 }, 5: { row: 2, col: 13 }, 6: { row: 2, col: 14 }, 7: { row: 2, col: 15 }, 8: { row: 2, col: 16 }, 9: { row: 2, col: 17 }, 10: { row: 2, col: 18 },
    11: { row: 3, col: 1 }, 12: { row: 3, col: 2 }, 13: { row: 3, col: 13 }, 14: { row: 3, col: 14 }, 15: { row: 3, col: 15 }, 16: { row: 3, col: 16 }, 17: { row: 3, col: 17 }, 18: { row: 3, col: 18 },
    19: { row: 4, col: 1 }, 20: { row: 4, col: 2 }, 21: { row: 4, col: 3 }, 22: { row: 4, col: 4 }, 23: { row: 4, col: 5 }, 24: { row: 4, col: 6 }, 25: { row: 4, col: 7 }, 26: { row: 4, col: 8 }, 27: { row: 4, col: 9 }, 28: { row: 4, col: 10 }, 29: { row: 4, col: 11 }, 30: { row: 4, col: 12 }, 31: { row: 4, col: 13 }, 32: { row: 4, col: 14 }, 33: { row: 4, col: 15 }, 34: { row: 4, col: 16 }, 35: { row: 4, col: 17 }, 36: { row: 4, col: 18 }
};

const preguntas = [
    { pregunta: "¿Qué subnivel se llena después del 4s?", opciones: ["4p", "3d", "5s", "4d"], respuesta: "3d" },
    { pregunta: "¿Cuál es la configuración electrónica del Sodio (Na)?", opciones: ["[He] 2s¹", "[Ne] 3s¹", "[Ar] 4s¹", "1s² 2s² 2p⁶"], respuesta: "[Ne] 3s¹" },
    { pregunta: "¿Qué elemento tiene el símbolo 'K'?", opciones: ["Kriptón", "Potasio", "Calcio", "Fósforo"], respuesta: "Potasio" },
    { pregunta: "¿Cuál es el número atómico del Carbono?", opciones: ["6", "12", "7", "8"], respuesta: "6" },
    { pregunta: "¿Qué partícula determina el número atómico?", opciones: ["Electrón", "Neutrón", "Protón", "Ión"], respuesta: "Protón" },
    { pregunta: "¿A qué grupo pertenece el Litio (Li)?", opciones: ["Grupo 1", "Grupo 2", "Grupo 13", "Grupo 18"], respuesta: "Grupo 1" },
    { pregunta: "¿Qué elemento es un gas noble?", opciones: ["Hidrógeno", "Oxígeno", "Argón", "Nitrógeno"], respuesta: "Argón" },
    { pregunta: "Según la regla de Hund, ¿cómo se llenan los electrones en un orbital?", opciones: ["En pares de espín opuesto", "De uno en uno antes de aparearse", "De forma aleatoria", "En cualquier orden"], respuesta: "De uno en uno antes de aparearse" },
    { pregunta: "¿Qué bloque de la tabla periódica está formado por los metales de transición?", opciones: ["Bloque s", "Bloque p", "Bloque d", "Bloque f"], respuesta: "Bloque d" },
    { pregunta: "¿Cuántos electrones puede contener el subnivel 'p'?", opciones: ["2", "6", "10", "14"], respuesta: "6" },
    { pregunta: "¿Qué elemento tiene configuración [Ar] 3d¹⁰ 4s²?", opciones: ["Cobre", "Zinc", "Galio", "Níquel"], respuesta: "Zinc" },
    { pregunta: "Un período en la tabla periódica es una...", opciones: ["Columna vertical", "Fila horizontal", "Sección de metales", "Sección de no metales"], respuesta: "Fila horizontal" }
];

const textos = {
    es: {
        'intro': 'Explora la Tabla Periódica, descubre la configuración electrónica de los elementos y pon a prueba tus conocimientos con nuestra trivia.',
        'theme-toggle': 'Modo Oscuro',
        'theme-toggle-light': 'Modo Claro',
        'fundamentos': 'Conceptos Fundamentales',
        'queEsConfiguracion': '¿Qué es la Configuración Electrónica?',
        'definicionConfiguracion': 'La **configuración electrónica** describe cómo se distribuyen los electrones en los orbitales atómicos de un átomo. Sigue principios clave como el de Aufbau (llenado de orbitales de menor a mayor energía), el de exclusión de Pauli (máximo de dos electrones por orbital con espines opuestos) y la regla de Hund (electrones desapareados primero).',
        'queEsTabla': '¿Qué es la Tabla Periódica?',
        'definicionTabla': 'La **Tabla Periódica** organiza los elementos químicos por su número atómico y propiedades químicas similares. Está organizada en **grupos** (columnas) y **períodos** (filas), permitiendo predecir el comportamiento de un elemento basándose en su posición.',
        'tituloTabla': 'Tabla Periódica Interactiva',
        'instruccionTabla': 'Haz clic en cualquier elemento para ver sus detalles.',
        'detallesElemento': 'Detalles del Elemento',
        'parrafoElemento': 'Elemento:',
        'parrafoSimbolo': 'Símbolo:',
        'parrafoNumero': 'Número Atómico:',
        'parrafoConfiguracion': 'Configuración Electrónica:',
        'tituloTrivia': '🧠 Trivia Química',
        'siguiente-pregunta': 'Siguiente Pregunta',
        'tituloContacto': '📩 Contáctanos',
        'labelNombre': 'Nombre:',
        'labelEmail': 'Correo Electrónico:',
        'labelMensaje': 'Mensaje:',
        'enviarMensaje': 'Enviar Mensaje',
        'alertExito': (nombre) => `¡Gracias por tu mensaje, ${nombre}!`,
        'alertError': 'Por favor, completa todos los campos del formulario.'
    },
    en: {
        'intro': 'Explore the Periodic Table, discover the electron configuration of elements and test your knowledge with our trivia.',
        'theme-toggle': 'Dark Mode',
        'theme-toggle-light': 'Light Mode',
        'fundamentos': 'Fundamental Concepts',
        'queEsConfiguracion': 'What is Electron Configuration?',
        'definicionConfiguracion': 'The **electron configuration** describes how electrons are distributed in the atomic orbitals of an atom. It follows key principles like Aufbau (filling orbitals from lowest to highest energy), the Pauli exclusion principle (maximum of two electrons per orbital with opposite spins), and Hund\'s rule (unpaired electrons first).',
        'queEsTabla': 'What is the Periodic Table?',
        'definicionTabla': 'The **Periodic Table** organizes chemical elements by their atomic number and similar chemical properties. It is arranged in **groups** (columns) and **periods** (rows), allowing for the prediction of an element\'s behavior based on its position.',
        'tituloTabla': 'Interactive Periodic Table',
        'instruccionTabla': 'Click on any element to see its details.',
        'detallesElemento': 'Element Details',
        'parrafoElemento': 'Element:',
        'parrafoSimbolo': 'Symbol:',
        'parrafoNumero': 'Atomic Number:',
        'parrafoConfiguracion': 'Electron Configuration:',
        'tituloTrivia': '🧠 Chemistry Trivia',
        'siguiente-pregunta': 'Next Question',
        'tituloContacto': '📩 Contact Us',
        'labelNombre': 'Name:',
        'labelEmail': 'Email:',
        'labelMensaje': 'Message:',
        'enviarMensaje': 'Send Message',
        'alertExito': (nombre) => `Thank you for your message, ${nombre}!`,
        'alertError': 'Please fill out all the form fields.'
    }
};

let preguntasDisponibles = [];
let preguntaActual = {};

// Genera la tabla periódica de forma interactiva
function crearTabla() {
    const tabla = document.getElementById("tabla-periodica");
    elementos.forEach(elem => {
        const celda = document.createElement("div");
        celda.classList.add("elemento");
        celda.textContent = elem.simbolo;
        celda.title = `${elem.nombre} (${elem.numero})`;
        const pos = posiciones[elem.numero];
        if (pos) {
            celda.style.gridColumn = pos.col;
            celda.style.gridRow = pos.row;
        }
        celda.addEventListener("click", () => mostrarInformacion(elem));
        tabla.appendChild(celda);
    });
}

function mostrarInformacion(elem) {
    document.getElementById("nombre").textContent = elem.nombre;
    document.getElementById("simbolo").textContent = elem.simbolo;
    document.getElementById("numero-atomico").textContent = elem.numero;
    document.getElementById("configuracion").textContent = elem.configuracion;
}

function mezclarPreguntas() {
    preguntasDisponibles = [...preguntas];
    for (let i = preguntasDisponibles.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [preguntasDisponibles[i], preguntasDisponibles[j]] = [preguntasDisponibles[j], preguntasDisponibles[i]];
    }
}

function mostrarPregunta() {
    if (preguntasDisponibles.length === 0) {
        document.getElementById("pregunta").textContent = "¡Has completado la trivia!";
        document.getElementById("opciones").innerHTML = "";
        document.getElementById("siguiente-btn").style.display = "none";
        return;
    }
    
    preguntaActual = preguntasDisponibles.pop();
    document.getElementById("pregunta").textContent = preguntaActual.pregunta;
    const opcionesDiv = document.getElementById("opciones");
    opcionesDiv.innerHTML = "";

    const opcionesMezcladas = [...preguntaActual.opciones].sort(() => Math.random() - 0.5);

    opcionesMezcladas.forEach(opcion => {
        const btn = document.createElement("div");
        btn.textContent = opcion;
        btn.className = "opcion";
        btn.onclick = () => verificarRespuesta(opcion, btn);
        opcionesDiv.appendChild(btn);
    });

    document.getElementById("resultado").textContent = "";
    document.getElementById("siguiente-btn").style.display = "none";
}

function verificarRespuesta(opcionSeleccionada, elemento) {
    const correcta = preguntaActual.respuesta;
    const opciones = document.querySelectorAll(".opcion");

    opciones.forEach(btn => {
        btn.onclick = null;
        if (btn.textContent === correcta) {
            btn.classList.add("correcta");
        } else {
            btn.classList.add("incorrecta");
        }
    });

    if (opcionSeleccionada === correcta) {
        document.getElementById("resultado").textContent = "¡Correcto! ✅";
    } else {
        document.getElementById("resultado").textContent = "Incorrecto ❌";
    }

    document.getElementById("siguiente-btn").style.display = "block";
}

// Lógica para el modo oscuro/claro
const themeToggleBtn = document.getElementById("theme-toggle");
const body = document.body;

themeToggleBtn.addEventListener("click", () => {
    const isDarkMode = body.classList.toggle("dark-mode");
    const currentLang = document.getElementById("language-selector").value;
    themeToggleBtn.textContent = isDarkMode ? textos[currentLang]['theme-toggle-light'] : textos[currentLang]['theme-toggle'];
});


// Lógica para el cambio de idioma
const languageSelector = document.getElementById("language-selector");
function updateLanguage(lang) {
    document.querySelectorAll('[data-lang]').forEach(element => {
        const key = element.getAttribute('data-lang');
        if (textos[lang][key]) {
            if (key === 'definicionConfiguracion' || key === 'definicionTabla') {
                element.innerHTML = textos[lang][key];
            } else {
                element.textContent = textos[lang][key];
            }
        }
    });
    const isDarkMode = body.classList.contains('dark-mode');
    themeToggleBtn.textContent = isDarkMode ? textos[lang]['theme-toggle-light'] : textos[lang]['theme-toggle'];
}

languageSelector.addEventListener('change', (e) => {
    updateLanguage(e.target.value);
});


// Lógica para el formulario de contacto
const contactForm = document.getElementById("contact-form");
contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    if (name && email && message) {
        const currentLang = document.getElementById("language-selector").value;
        alert(textos[currentLang].alertExito(name));
        contactForm.reset();
    } else {
        const currentLang = document.getElementById("language-selector").value;
        alert(textos[currentLang].alertError);
    }
});


// Inicialización
document.addEventListener("DOMContentLoaded", () => {
    crearTabla();
    mezclarPreguntas();
    mostrarPregunta();
    document.getElementById("siguiente-btn").addEventListener("click", mostrarPregunta);
    updateLanguage('es'); // Establece el idioma por defecto
});