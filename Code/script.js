"use strict";

const cpuText = document.getElementById("cpu");
const ramText = document.getElementById("ram");
const diskText = document.getElementById("disk");
const networkText = document.getElementById("network");

const cpuBar = document.getElementById("cpu-bar");
const ramBar = document.getElementById("ram-bar");
const diskBar = document.getElementById("disk-bar");

const clock = document.getElementById("clock");


const CONFIG = {
    statsInterval: 2500,
    clockInterval: 1000,
    cpuRange: [10, 100],
    ramRange: [20, 100],
    diskRange: [5, 95],
    networkRange: [50, 900]
};

function random(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function formatTime(value) {
    return String(value).padStart(2, "0");
}


function updateStats() {

    const cpu = random(...CONFIG.cpuRange);
    const ram = random(...CONFIG.ramRange);
    const disk = random(...CONFIG.diskRange);
    const network = random(...CONFIG.networkRange);

    cpuText.textContent = `${cpu}%`;
    ramText.textContent = `${ram}%`;
    diskText.textContent = `${disk}%`;
    networkText.textContent = `${network} Mbps`;

    cpuBar.style.width = `${cpu}%`;
    ramBar.style.width = `${ram}%`;
    diskBar.style.width = `${disk}%`;

    updateBarColor(cpuBar, cpu);
    updateBarColor(ramBar, ram);
    updateBarColor(diskBar, disk);
}

function updateBarColor(bar, value) {

    if (value >= 85) {
        bar.style.background = "#ef4444"; // red
    } 
    else if (value >= 60) {
        bar.style.background = "#f59e0b"; // orange
    } 
    else {
        bar.style.background = "linear-gradient(90deg, #22c55e, #38bdf8)";
    }
}

function updateClock() {

    const now = new Date();

    const hours = formatTime(now.getHours());
    const minutes = formatTime(now.getMinutes());
    const seconds = formatTime(now.getSeconds());

    clock.textContent = `${hours}:${minutes}:${seconds}`;
}


function init() {
    updateStats();
    updateClock();
}


init();

setInterval(updateStats, CONFIG.statsInterval);
setInterval(updateClock, CONFIG.clockInterval);