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