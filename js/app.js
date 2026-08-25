"use strict";

const WORK_DURATION = 1500;
const BREAK_DURATION = 300;

const MODE_WORK = "work";
const MODE_BREAK = "break";

const MODE_LABELS = {
    [MODE_WORK]: "Sesión de trabajo",
    [MODE_BREAK]: "Descanso corto"
};

const DURATIONS = {
    [MODE_WORK]: WORK_DURATION,
    [MODE_BREAK]: BREAK_DURATION
};

const state = {
    mode: MODE_WORK,
    remaining: WORK_DURATION,
    endTime: null,
    intervalId: null
};

let completedPomodoros = 0;
let audioCtx = null;

const displayEl = document.getElementById("timer-display");
const modeLabelEl = document.getElementById("mode-label");
const announcerEl = document.getElementById("announcer");
const countEl = document.getElementById("pomodoro-count");
const startBtn = document.getElementById("btn-start");
const pauseBtn = document.getElementById("btn-pause");
const resetBtn = document.getElementById("btn-reset");
const appEl = document.querySelector(".app");

function formatTime(totalSeconds) {
    const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
    const seconds = String(totalSeconds % 60).padStart(2, "0");
    return `${minutes}:${seconds}`;
}

function render() {
    displayEl.textContent = formatTime(state.remaining);
    document.title = `${formatTime(state.remaining)} · ${MODE_LABELS[state.mode]} | Pomodoro`;
}

function updateButtons() {
    const running = state.intervalId !== null;
    startBtn.disabled = running;
    pauseBtn.disabled = !running;
}

function start() {
    if (state.intervalId !== null) return;
    ensureAudio();
    state.endTime = Date.now() + state.remaining * 1000;
    state.intervalId = setInterval(tick, 250);
    updateButtons();
}

function pause() {
    if (state.intervalId === null) return;
    clearInterval(state.intervalId);
    state.intervalId = null;
    state.remaining = Math.max(0, Math.round((state.endTime - Date.now()) / 1000));
    render();
    updateButtons();
}

function reset() {
    clearInterval(state.intervalId);
    state.intervalId = null;
    state.remaining = DURATIONS[state.mode];
    render();
    updateButtons();
}

function tick() {
    state.remaining = Math.max(0, Math.round((state.endTime - Date.now()) / 1000));
    render();
    if (state.remaining === 0) {
        completeCycle();
    }
}

function completeCycle() {
    clearInterval(state.intervalId);
    state.intervalId = null;
    playBeep();
    flash();

    if (state.mode === MODE_WORK) {
        completedPomodoros++;
        countEl.textContent = completedPomodoros;
        setMode(MODE_BREAK);
        announce("Ciclo completado. Toma un descanso corto de 5 minutos.");
    } else {
        setMode(MODE_WORK);
        announce("Descanso terminado. Es hora de trabajar.");
    }
    updateButtons();
}

function setMode(newMode) {
    state.mode = newMode;
    state.remaining = DURATIONS[state.mode];
    document.body.classList.toggle("mode-work", state.mode === MODE_WORK);
    document.body.classList.toggle("mode-break", state.mode === MODE_BREAK);
    modeLabelEl.textContent = MODE_LABELS[state.mode];
    render();
}

function flash() {
    appEl.classList.remove("is-flashing");
    void appEl.offsetWidth;
    appEl.classList.add("is-flashing");
}

function announce(message) {
    announcerEl.textContent = "";
    setTimeout(() => {
        announcerEl.textContent = message;
    }, 100);
}

function ensureAudio() {
    if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === "suspended") {
        audioCtx.resume();
    }
}

function playBeep() {
    if (!audioCtx || audioCtx.state !== "running") return;
    const baseTime = audioCtx.currentTime;
    const offsets = [0, 0.35, 0.7];

    offsets.forEach((offset) => {
        const oscillator = audioCtx.createOscillator();
        const gain = audioCtx.createGain();

        oscillator.type = "sine";
        oscillator.frequency.value = 880;
        gain.gain.setValueAtTime(0.0001, baseTime + offset);
        gain.gain.exponentialRampToValueAtTime(0.35, baseTime + offset + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, baseTime + offset + 0.28);

        oscillator.connect(gain);
        gain.connect(audioCtx.destination);
        oscillator.start(baseTime + offset);
        oscillator.stop(baseTime + offset + 0.3);
    });
}

startBtn.addEventListener("click", start);
pauseBtn.addEventListener("click", pause);
resetBtn.addEventListener("click", reset);

setMode(MODE_WORK);
updateButtons();
