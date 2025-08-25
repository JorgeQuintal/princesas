// 🎉 Cuenta regresiva
// Fecha objetivo
const targetDate = new Date("November 20, 2025 00:00:00").getTime();

// Función para actualizar el contador
function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance < 0) {
        document.getElementById("countdown").innerHTML = "¡La fecha llegó!";
        clearInterval(interval);
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Actualizar valores
    setTimeWithAnimation('days', days);
    setTimeWithAnimation('hours', hours);
    setTimeWithAnimation('minutes', minutes);
    setTimeWithAnimation('seconds', seconds);
}

// Función para animar cada cambio de número
function setTimeWithAnimation(id, value) {
    const el = document.getElementById(id);
    if (el.innerText != value) {
        el.innerText = value;
        el.classList.remove('pop');
        void el.offsetWidth; // reinicia animación
        el.classList.add('pop');
    }
}

// Actualizar cada segundo
const interval = setInterval(updateCountdown, 1000);
updateCountdown();

const playBtn = document.getElementById('play-btn');
const music = document.getElementById('bg-music');
const iconPlay = document.getElementById('icon-play');
const iconPause = document.getElementById('icon-pause');
let isPlaying = false;

// Control del botón
playBtn.addEventListener('click', () => {
    if (!isPlaying) {
        music.play().catch(() => {}); // evita error por autoplay
        iconPlay.style.display = "none";
        iconPause.style.display = "block";
    } else {
        music.pause();
        iconPlay.style.display = "block";
        iconPause.style.display = "none";
    }
    isPlaying = !isPlaying;
});

// Primer click en cualquier parte de la página
document.body.addEventListener('click', () => {
    if (!isPlaying) {
        music.play().catch(() => {});
        iconPlay.style.display = "none";
        iconPause.style.display = "block";
        isPlaying = true;
    }
}, { once: true });