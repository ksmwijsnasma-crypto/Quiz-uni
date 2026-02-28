// ==========================================
// 1. MOTOR DE BOKEH 3D SUAVE (Canvas GPU)
// ==========================================
const canvas = document.getElementById('bokeh-canvas');
const ctx = canvas.getContext('2d');
let particlesArray = [];

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Mouse suave
let mouse = { x: canvas.width / 2, y: canvas.height / 2, radius: 100 };

window.addEventListener('mousemove', (e) => {
	// Movimiento muy suave del centro
	mouse.x = e.x;
	mouse.y = e.y;
});

class Particle {
	constructor() {
		this.x = Math.random() * canvas.width;
		this.y = Math.random() * canvas.height;
		this.size = Math.random() * 8 + 1; // Bokeh grandes y suaves
		this.speedX = (Math.random() * 0.5) - 0.25; // Movimiento muy lento
		this.speedY = (Math.random() * 0.5) - 0.25;
		this.opacity = Math.random() * 0.5;
	}
	update() {
		this.x += this.speedX;
		this.y += this.speedY;

		// Reacción suave al mouse (Profundidad)
		let dx = mouse.x - this.x;
		let dy = mouse.y - this.y;
		let distance = Math.sqrt(dx*dx + dy*dy);
		if (distance < mouse.radius) {
			// Empuje muy leve
			if (mouse.x < this.x && this.x < canvas.width) this.x += 0.5;
			if (mouse.x > this.x && this.x > 0) this.x -= 0.5;
			if (mouse.y < this.y && this.y < canvas.height) this.y += 0.5;
			if (mouse.y > this.y && this.y > 0) this.y -= 0.5;
		}

		// Envolver bordes
		if (this.x > canvas.width) this.x = 0; else if (this.x < 0) this.x = canvas.width;
		if (this.y > canvas.height) this.y = 0; else if (this.y < 0) this.y = canvas.height;
	}
	draw() {
		ctx.beginPath();
		ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
		// Color Celeste Nicaragua muy suave
		ctx.fillStyle = `rgba(0, 176, 240, ${this.opacity})`;
		ctx.fill();
	}
}

function initParticles() {
	particlesArray = [];
	let numParticles = (canvas.width * canvas.height) / 15000; // Pocas partículas
	for (let i = 0; i < numParticles; i++) {
		particlesArray.push(new Particle());
	}
}

function animateParticles() {
	requestAnimationFrame(animateParticles);
	// Fondo casi negro con estela muy suave
	ctx.fillStyle = 'rgba(0, 2, 5, 0.1)';
	ctx.fillRect(0, 0, canvas.width, canvas.height);
	for (let i = 0; i < particlesArray.length; i++) {
		particlesArray[i].update();
		particlesArray[i].draw();
	}
}

initParticles();
animateParticles();

// Redimensionamiento suave
window.addEventListener('resize', () => {
	canvas.width = window.innerWidth;
	canvas.height = window.innerHeight;
	initParticles();
});

// ==========================================
// 2. LÓGICA DEL QUIZ, NIVELES Y VOZ
// ==========================================
const bancoPreguntas = {
	facil: [
		{ pregunta: "¿Cuál es el Ave Nacional de Nicaragua?", imagen: "guardabarranco.png", opciones: ["El Guardabarranco", "El Zanate", "La Paloma"], respuestaCorrecta: 0 },
		{ pregunta: "¿Cuál es nuestro Árbol Nacional?", imagen: "madrono.png", opciones: ["El Pochote", "El Madroño", "El Guanacaste"], respuestaCorrecta: 1 },
		{ pregunta: "¿Qué flor representa oficialmente a nuestro país?", imagen: "sacuanjoche.png", opciones: ["La Rosa", "El Sacuanjoche", "La Orquídea"], respuestaCorrecta: 1 },
		{ pregunta: "¿Cuántas franjas tiene la Bandera Nacional?", imagen: "bandera.png", opciones: ["Dos", "Tres", "Cuatro"], respuestaCorrecta: 1 },
		{ pregunta: "¿Cuáles son los colores de la Bandera Nacional?", imagen: "bandera_colores.png", opciones: ["Rojo y Azul", "Azul, Blanco y Azul", "Celeste y Blanco"], respuestaCorrecta: 1 }
	],
	dificil: [
		{ pregunta: "¿En qué año se crearon la actual Bandera y Escudo Nacional?", imagen: "escudo_ano.jpg", opciones: ["1908", "1821", "1971"], respuestaCorrecta: 0 },
		{ pregunta: "¿Qué significa el triángulo equilátero del Escudo?", imagen: "triangulo.jpg", opciones: ["Guerra", "Igualdad", "Riqueza"], respuestaCorrecta: 1 },
		{ pregunta: "¿Cuántos volcanes aparecen en el Escudo Nacional?", imagen: "volcanes.jpg", opciones: ["Tres", "Cinco", "Siete"], respuestaCorrecta: 1 },
		{ pregunta: "¿Qué representan los volcanes del Escudo?", imagen: "volcanes_rep.jpg", opciones: ["Las 5 repúblicas", "Los departamentos", "Las cordilleras"], respuestaCorrecta: 0 },
		{ pregunta: "¿Quién escribió la letra de nuestro Himno Nacional?", imagen: "himno.jpg", opciones: ["Rubén Darío", "Salomón Ibarra", "José D. Estrada"], respuestaCorrecta: 1 }
	],
	extremo: [
		{ pregunta: "¿Qué corona el gorro frigio en el Escudo Nacional?", imagen: "gorro.jpg", opciones: ["Una estrella", "Un arcoíris", "Una paloma"], respuestaCorrecta: 1 },
		{ pregunta: "¿En qué fecha se celebra el Día de la Bandera Nacional?", imagen: "dia_bandera.jpg", opciones: ["14 de Julio", "14 de Septiembre", "15 de Septiembre"], respuestaCorrecta: 0 },
		{ pregunta: "¿Cuál es el nombre científico del Guardabarranco?", imagen: "cientifico.jpg", opciones: ["Eumomota superciliosa", "Plumeria rubra", "Calycophyllum"], respuestaCorrecta: 0 },
		{ pregunta: "¿En qué meses florece tradicionalmente el Madroño?", imagen: "flor_madrono.jpg", opciones: ["Mayo a Julio", "Noviembre a Enero", "Marzo a Abril"], respuestaCorrecta: 1 },
		{ pregunta: "¿Qué simboliza el gorro frigio en el Escudo?", imagen: "libertad.jpg", opciones: ["La sangre derramada", "La libertad", "La paz"], respuestaCorrecta: 1 }
	]
};

const niveles = ["facil", "dificil", "extremo"];
const nombresNiveles = ["Fácil", "Difícil", "Extremo"];

let indiceNivelActual = 0;
let indicePreguntaActual = 0;
let puntajeGlobal = 0;
const totalPreguntas = 15;

const screenStart = document.getElementById('screen-start');
const quizWrapper = document.getElementById('quiz-wrapper');
const flipperCard = document.getElementById('flipper-card');
const screenResults = document.getElementById('screen-results');
const btnStart = document.getElementById('btn-start');

// Inicializar VanillaTilt con Parallax Interno
function initTilt() {
	VanillaTilt.init(document.querySelectorAll("[data-tilt]"), {
		// Configuraciones muy suaves
		max: 5, // Casi nada de giro
		speed: 600,
		glare: true,
		"max-glare": 0.15,
		perspective: 1500,
		scale: 1.01 // Pequeño lift
	});

	// Aplicar Parallax Interno (translateZ dinámico)
	const elements = document.querySelectorAll('.parallax-element');
	elements.forEach(el => {
		const z = el.getAttribute('data-z') || 20;
		el.style.transform = `translateZ(${z}px)`;
	});
}

btnStart.addEventListener('click', iniciarQuiz);

function hablar(texto) {
	if ('speechSynthesis' in window) {
		window.speechSynthesis.cancel();
		const mensaje = new SpeechSynthesisUtterance(texto);
		mensaje.lang = 'es-NI'; 
		mensaje.rate = 0.95; // Un poquito más lento para ser suave
		window.speechSynthesis.speak(mensaje);
	}
}

function iniciarQuiz() {
	hablar("Sincronizando . Iniciando Nivel Fácil.");
	screenStart.classList.add('oculta');
	quizWrapper.classList.remove('oculta');
	setTimeout(initTilt, 100); // Dar tiempo al DOM
	cargarPregunta();
}

function cargarPregunta() {
	const nivelActualKey = niveles[indiceNivelActual];
	const dataPregunta = bancoPreguntas[nivelActualKey][indicePreguntaActual];
	const numeroPreguntaGlobal = (indiceNivelActual * 5) + indicePreguntaActual + 1;

	document.getElementById("texto-nivel").innerText = `Nivel: ${nombresNiveles[indiceNivelActual]}`;
	document.getElementById("progreso-texto").innerText = `${numeroPreguntaGlobal} / ${totalPreguntas}`;
	document.getElementById("texto-pregunta").innerText = dataPregunta.pregunta;

	const imagenSimbolo = document.getElementById("imagen-simbolo");
	if (nivelActualKey === 'facil') {
		imagenSimbolo.style.display = 'block';
		imagenSimbolo.src = `images/${dataPregunta.imagen}`; 
	} else {
		imagenSimbolo.style.display = 'none';
	}

	const opcionesDiv = document.getElementById("opciones-container");
	opcionesDiv.innerHTML = "";
	
	dataPregunta.opciones.forEach((opcion, index) => {
		const btn = document.createElement("button");
		btn.innerText = opcion;
		btn.onclick = () => manejarRespuesta(index, dataPregunta.respuestaCorrecta, btn);
		opcionesDiv.appendChild(btn);
	});
}

// --- FUNCIÓN DE VOZ TÁCTICA REINTEGRADA ---
function leerPreguntaYOpciones() {
	const nivelActualKey = niveles[indiceNivelActual];
	const dataPregunta = bancoPreguntas[nivelActualKey][indicePreguntaActual];
	
	let textoCompleto = dataPregunta.pregunta + "... Opciones... ";
	
	dataPregunta.opciones.forEach((opcion, index) => {
		textoCompleto += `Opción ${index + 1}... ${opcion}. ... `;
	});

	hablar(textoCompleto);
}

function manejarRespuesta(indiceSeleccionado, indiceCorrecto, btnElement) {
	const esCorrecta = indiceSeleccionado === indiceCorrecto;
	
	if (esCorrecta) {
		puntajeGlobal++;
		hablar("Afirmativo.");
		btnElement.style.background = "rgba(0, 255, 100, 0.15)";
		btnElement.style.borderColor = "#00ff64";
	} else {
		hablar("Negativo.");
		btnElement.style.background = "rgba(255, 50, 50, 0.15)";
		btnElement.style.borderColor = "#ff3232";
	}

	const botones = document.querySelectorAll('#opciones-container button');
	botones.forEach(btn => btn.disabled = true);

	indicePreguntaActual++;
	const nivelActualKey = niveles[indiceNivelActual];
	
	setTimeout(() => {
		if (indicePreguntaActual < bancoPreguntas[nivelActualKey].length) {
			cargarPregunta();
		} else {
			// ANIMACIÓN FLIP 3D SUAVE AL CAMBIAR DE NIVEL
			indiceNivelActual++;
			indicePreguntaActual = 0.;
			
			if (indiceNivelActual < niveles.length) {
				flipperCard.classList.add('flipped');
				hablar(`Atención. Elevando frecuencia a nivel ${nombresNiveles[indiceNivelActual]}.`);
				
				setTimeout(() => {
					cargarPregunta();
					flipperCard.classList.remove('flipped');
					setTimeout(initTilt, 100); // Re-init tilt tras flip
				}, 2500); 
			} else {
				mostrarResultados();
			}
		}
	}, 1200);
}

function mostrarResultados() {
	quizWrapper.classList.add('oculta');
	screenResults.classList.remove('oculta');
	
	document.getElementById("puntaje-final").innerText = puntajeGlobal;
	const textoFinal = lograsteRendimiento(puntajeGlobal);
	document.getElementById("mensaje-final").innerText = textoFinal;
	hablar(`Sistema detenido. Puntuación final: ${puntajeGlobal} de 15. ${textoFinal}`);
}

function lograsteRendimiento(score) {
	if (score === 15) return "Rendimiento óptimo. Conoces perfectamente tu patria.";
	if (score >= 10) return "Buen rendimiento. Demuestras orgullo nacional.";
	return "Rendimiento bajo. Se recomienda repasar los símbolos.";
}

// Iniciar Bokeh al cargar
window.onload = () => {
	initParticles();
	animateParticles();
};