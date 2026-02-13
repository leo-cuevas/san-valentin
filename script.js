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

// === CANDADO INTERACTIVO ===
const correctCombination = [3,0,0,7];
const digits = Array.from(document.querySelectorAll(".digit"));
const clickSound = document.getElementById("click-sound");
const unlockSound = document.getElementById("unlock-sound");
const message = document.getElementById("lock-message");
const lockBody = document.querySelector(".lock-body");
const shackle = document.querySelector(".shackle");

// Mensaje inicial
function updateInitialMessage() {
    const allZero = digits.every(d => parseInt(d.textContent) === 0);
    if(allZero) {
        message.textContent = "Digita nuestra combinación 💌";
    }
}
updateInitialMessage();

// Eventos flechas
digits.forEach((digitElement, i) => {
    const container = digitElement.parentElement;
    const upBtn = container.querySelector(".arrow.up");
    const downBtn = container.querySelector(".arrow.down");

    upBtn.addEventListener("click", () => {
        let current = parseInt(digitElement.textContent);
        digitElement.textContent = (current + 1) % 10;
        clickSound.currentTime = 0;
        clickSound.play();
        checkCombination();
    });

    downBtn.addEventListener("click", () => {
        let current = parseInt(digitElement.textContent);
        digitElement.textContent = (current - 1 + 10) % 10;
        clickSound.currentTime = 0;
        clickSound.play();
        checkCombination();
    });
});

// Revisar combinación
function checkCombination() {
    const currentCombo = digits.map(d => parseInt(d.textContent));
    let correctCount = currentCombo.filter((num, i) => num === correctCombination[i]).length;

    // Brillo progresivo
    const intensity = correctCount / correctCombination.length;
    lockBody.style.boxShadow = `0 0 ${50 + 150*intensity}px rgba(255,215,0,${0.4 + intensity*0.6}), 0 0 ${100 + 300*intensity}px rgba(255,255,224,${0.3 + intensity*0.5})`;

    if(currentCombo.every(d => d === 0)){
        message.textContent = "Digita nuestra combinación 💌";
    } else if(correctCount === 4){
        message.textContent = "¡Nuestro amor se ha desbloqueado! 💖";
        unlockSound.play();
        shackle.classList.add("open");
        setTimeout(() => {
            window.location.href = "sorpresa.html";
        }, 2000);
    } else if(correctCount > 0){
        message.textContent = "¡Vas por buen camino mi amor! 💓";
    } else {
        message.textContent = "Vuelve a intentarlo...";
    }
}
