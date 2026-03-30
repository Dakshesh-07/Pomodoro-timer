// Starfield Generation
function createStars() {
    const starfield = document.getElementById('starfield');
    if (!starfield) return;

    const starCount = 150;
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        
        const size = Math.random() * 2 + 1;
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const duration = Math.random() * 3 + 2;
        const delay = Math.random() * 5;

        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.left = `${x}%`;
        star.style.top = `${y}%`;
        star.style.setProperty('--duration', `${duration}s`);
        star.style.animationDelay = `${delay}s`;

        starfield.appendChild(star);
    }

    // Add some nebulae
    const nebula1 = document.createElement('div');
    nebula1.className = 'nebula w-[60%] h-[60%] bg-violet-900/20 top-[-10%] left-[-10%]';
    starfield.appendChild(nebula1);

    const nebula2 = document.createElement('div');
    nebula2.className = 'nebula w-[50%] h-[50%] bg-cyan-900/10 bottom-[-10%] right-[-10%]';
    starfield.appendChild(nebula2);
}

// Pomodoro Timer Logic
let timeLeft = 25 * 60; // 25 minutes in seconds
let timerInterval = null;
let isRunning = false;

const timerDisplay = document.getElementById('timer');
const startBtn = document.getElementById('start-btn');
const resetBtn = document.getElementById('reset-btn');
const skipBtn = document.getElementById('skip-btn');
const playIcon = document.getElementById('play-icon');
const pauseIcon = document.getElementById('pause-icon');

// Audio Logic
let currentAudio = null;
const rainBtn = document.getElementById('btn-rain');
const noiseBtn = document.getElementById('btn-noise');

const audioSources = {
    rain: 'https://www.soundjay.com/nature/sounds/rain-01.mp3',
    noise: 'https://www.soundjay.com/misc/sounds/white-noise-01.mp3'
};

function toggleAudio(type, btn) {
    if (currentAudio && currentAudio.src === audioSources[type]) {
        currentAudio.pause();
        currentAudio = null;
        btn.classList.remove('border-cyan-400/50', 'bg-cyan-400/5');
        btn.querySelector('span').classList.remove('text-cyan-400');
        btn.querySelector('div').classList.remove('bg-cyan-400', 'shadow-[0_0_8px_#00e5ff]');
        btn.querySelector('div').classList.add('bg-white/20');
        return;
    }

    if (currentAudio) {
        currentAudio.pause();
        document.querySelectorAll('.audio-btn').forEach(b => {
            b.classList.remove('border-cyan-400/50', 'bg-cyan-400/5');
            b.querySelector('span').classList.remove('text-cyan-400');
            const dot = b.querySelector('div');
            dot.classList.remove('bg-cyan-400', 'shadow-[0_0_8px_#00e5ff]');
            dot.classList.add('bg-white/20');
        });
    }

    currentAudio = new Audio(audioSources[type]);
    currentAudio.loop = true;
    currentAudio.play().catch(e => console.log("Audio play blocked by browser. Click anywhere to enable."));
    
    btn.classList.add('border-cyan-400/50', 'bg-cyan-400/5');
    btn.querySelector('span').classList.add('text-cyan-400');
    const dot = btn.querySelector('div');
    dot.classList.remove('bg-white/20');
    dot.classList.add('bg-cyan-400', 'shadow-[0_0_8px_#00e5ff]');
}

function updateTimerDisplay() {
    if (!timerDisplay) return;
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

function startTimer() {
    if (isRunning) return;
    
    isRunning = true;
    playIcon.classList.add('hidden');
    pauseIcon.classList.remove('hidden');

    timerInterval = setInterval(() => {
        if (timeLeft > 0) {
            timeLeft--;
            updateTimerDisplay();
        } else {
            clearInterval(timerInterval);
            isRunning = false;
            playIcon.classList.remove('hidden');
            pauseIcon.classList.add('hidden');
            // Automatic navigation to Cool Down
            window.location.href = 'solar.html';
        }
    }, 1000);
}

function pauseTimer() {
    clearInterval(timerInterval);
    isRunning = false;
    playIcon.classList.remove('hidden');
    pauseIcon.classList.add('hidden');
}

function toggleTimer() {
    if (isRunning) {
        pauseTimer();
    } else {
        startTimer();
    }
}

function resetTimer() {
    pauseTimer();
    timeLeft = 25 * 60;
    updateTimerDisplay();
}

function skipToCoolDown() {
    pauseTimer();
    window.location.href = 'solar.html';
}

// Event Listeners
if (startBtn) startBtn.addEventListener('click', toggleTimer);
if (resetBtn) resetBtn.addEventListener('click', resetTimer);
if (skipBtn) skipBtn.addEventListener('click', skipToCoolDown);

if (rainBtn) rainBtn.addEventListener('click', () => toggleAudio('rain', rainBtn));
if (noiseBtn) noiseBtn.addEventListener('click', () => toggleAudio('noise', noiseBtn));

// Break Timer Logic (for solar.html)
function initBreakTimer() {
    const breakTimerDisplay = document.getElementById('break-timer');
    if (!breakTimerDisplay) return;

    let breakTimeLeft = 5 * 60; // 5 minutes

    function updateBreakDisplay() {
        const minutes = Math.floor(breakTimeLeft / 60);
        const seconds = breakTimeLeft % 60;
        breakTimerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }

    const breakInterval = setInterval(() => {
        if (breakTimeLeft > 0) {
            breakTimeLeft--;
            updateBreakDisplay();
        } else {
            clearInterval(breakInterval);
            const container = document.getElementById('break-timer-container');
            if (container) {
                container.innerHTML = '<span class="text-[10px] tracking-[0.2em] uppercase text-cyan-400 animate-pulse font-bold">Break Over</span>';
            }
            // Automatic navigation back to Focus Mode after a short delay
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 3000);
        }
    }, 1000);
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    createStars();
    updateTimerDisplay();
    initBreakTimer();
});
