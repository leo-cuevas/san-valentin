// === CORAZONES Y PARTICULAS ===
const heartsContainer = document.getElementById("hearts-container");
const particlesContainer = document.getElementById("particles-container");

const heartColors = [
    "#ff0000","#ff4d6d","#ff758f","#ff8fa3",
    "#ffb3c6","#ffc2d1","#ffffff","#ffe5ec","#c9184a","#a4133c",
    "#ff1e56","#ff6f91","#ff97c1","#fcb9c2"
];

function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart-float");
    heart.innerHTML = "❤";
    heart.style.left = Math.random() * 100 + "vw";
    const depth = Math.random();
    const size = 20 + depth * 60;
    heart.style.fontSize = size + "px";
    heart.style.animationDuration = (9 - depth * 4) + "s";
    heart.style.opacity = 0.6 + depth * 0.4;
    heart.style.color = heartColors[Math.floor(Math.random() * heartColors.length)];
    heartsContainer.appendChild(heart);
    setTimeout(() => heart.remove(), (9 - depth * 4) * 1000);
}

function createParticle() {
    const particle = document.createElement("div");
    particle.classList.add("particle");
    particle.style.left = Math.random() * 100 + "vw";
    const depth = Math.random();
    const size = 1 + depth * 3;
    particle.style.width = size + "px";
    particle.style.height = size + "px";
    particle.style.animationDuration = (12 - depth * 6) + "s";
    particle.style.opacity = 0.5 + depth * 0.5;
    particlesContainer.appendChild(particle);
    setTimeout(() => particle.remove(), (12 - depth * 6) * 1000);
}

setInterval(createHeart, 120);
setInterval(createParticle, 80);

// ===== TEXTO POR LÍNEAS =====
const line1Text = "¿Quieres";
const line2Text = "ser mi";
const line3Text = "San Valentín?";

// ===== COLORES TORNASOL SAN VALENTÍN =====
const colors = [
    "linear-gradient(145deg,#ff4d6d,#c9184a)",
    "linear-gradient(145deg,#ff758f,#ff8fab)",
    "linear-gradient(145deg,#ff99c8,#ff4d6d)",
    "linear-gradient(145deg,#ffb3c6,#ff5d8f)",
    "linear-gradient(145deg,#ff7096,#d0006f)",
    "linear-gradient(145deg,#ff85a1,#ff477e)"
];

// ===== FUNCIÓN PARA CREAR UNA LÍNEA =====
function createLine(text, containerId){

    const container = document.getElementById(containerId);

    let colorIndex = 0;

    for(let char of text){

        // Si es espacio, crea separación sin corazón
        if(char === " "){
            const space = document.createElement("div");
            space.style.width = "20px";
            container.appendChild(space);
            continue;
        }

        // Crear corazón
        const heart = document.createElement("div");
        heart.classList.add("heart-letter");

        // Asignar color tornasol
        heart.style.background = colors[colorIndex];
        heart.style.backgroundImage = colors[colorIndex];

        // Crear letra
        const span = document.createElement("span");
        span.textContent = char;

        // Insertar letra dentro del corazón
        heart.appendChild(span);

        // Agregar corazón a la línea
        container.appendChild(heart);

        // Rotar colores
        colorIndex++;
        if(colorIndex >= colors.length){
            colorIndex = 0;
        }
    }
}

// ===== EJECUCIÓN =====
createLine(line1Text,"line1");
createLine(line2Text,"line2");
createLine(line3Text,"line3");


// ===== BOTÓN ACEPTAR =====
document.getElementById("yesBtn").addEventListener("click", function(){
    window.location.href = "aceptaste.html";
});

// ===== BOTÓN QUE HUYE =====
const noBtn = document.getElementById("noBtn");

noBtn.addEventListener("mouseover", function(){

    // Movimiento corto para que no se vaya lejos
    const randomX = (Math.random() - 0.5) * 400; // máximo 60px a cada lado
    const randomY = (Math.random() - 0.5) * 200;  // máximo 30px arriba/abajo

    noBtn.style.position = "relative";
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
});

