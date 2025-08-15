let startTime;
let updatedTime;
let difference = 0;
let timerInterval;
let running = false;

const display = document.querySelector(".display");
const laps = document.getElementById("laps");

document.getElementById("start").addEventListener("click", () => {
    if (!running) {
        startTime = new Date().getTime() - difference;
        timerInterval = setInterval(updateTime, 1000);
        running = true;
    }
});

document.getElementById("pause").addEventListener("click", () => {
    if (running) {
        clearInterval(timerInterval);
        difference = new Date().getTime() - startTime;
        running = false;
    }
});

document.getElementById("reset").addEventListener("click", () => {
    clearInterval(timerInterval);
    running = false;
    difference = 0;
    display.textContent = "00:00:00";
    laps.innerHTML = "";
});

document.getElementById("lap").addEventListener("click", () => {
    if (running) {
        const li = document.createElement("li");
        li.textContent = display.textContent;
        laps.appendChild(li);
    }
});

function updateTime() {
    updatedTime = new Date().getTime() - startTime;
    let hours = Math.floor((updatedTime / (1000 * 60 * 60)) % 24);
    let minutes = Math.floor((updatedTime / (1000 * 60)) % 60);
    let seconds = Math.floor((updatedTime / 1000) % 60);

    hours = (hours < 10) ? "0" + hours : hours;
    minutes = (minutes < 10) ? "0" + minutes : minutes;
    seconds = (seconds < 10) ? "0" + seconds : seconds;

    display.textContent = `${hours}:${minutes}:${seconds}`;
}
