function getStartAndEndTime() {
    const startTime = new Date("2026-01-01T00:00:00").getTime();
    const endTime = new Date("2027-01-01T01:00:00").getTime();
    return [startTime, endTime];
}

let elem;

function getData() {
    let startAndEndTime = getStartAndEndTime();
    let now = new Date().getTime();

    let coveredTime = now - startAndEndTime[0];
    let pendingTime = startAndEndTime[1] - now;

    //convert Millisec to time units
    let milliSecDay = 24 * 60 * 60 * 1000;
    let milliSecHr = 60 * 60 * 1000;
    let milliSecSec = 60 * 1000;

    let days = Math.floor(pendingTime / milliSecDay);
    let hrs = Math.floor((pendingTime % milliSecDay) / milliSecHr);
    let mins = Math.floor((pendingTime % milliSecHr) / milliSecSec);
    let sec = Math.floor((pendingTime % milliSecSec) / 1000);

    //get Percentage of covered
    let totalTime = startAndEndTime[1] - startAndEndTime[0];
    let per = (coveredTime / totalTime) * 100;
    return [days, hrs, mins, sec, per];
}

function updateTimer() {
    let res = getData();
    document.getElementById("days").innerText = res[0];
    document.getElementById("hours").innerText = res[1];
    document.getElementById("minutes").innerText = res[2];
    document.getElementById("seconds").innerText = res[3];
    elem.style.width = `${res[4]}%`;
}

//Timer Logic
let timerInputElem = document.getElementById("timePart");
let hrElem = document.getElementById("hrs");
let minElem = document.getElementById("mins");
let secElem = document.getElementById("secs");
let millisecElem = document.getElementById("msecs");
let controlBtn = document.getElementById("pause-timer-btn");

let Over = false;
let controlFlag = true;
let pauseTime;
let tempFlag = true;
let endTime = 0;
let startInterval;
let timerEvent;

function startTimer(pauseTimer, endTime) {
    console.log("startInterval-0", startInterval);
    const st = Date.now();
    const end = endTime;
    // clearInterval(startInterval);
    // timerEvent = setInterval(setTimer, 500, st, end);
    console.log(
        `Over : ${Over} Control Flag : ${controlFlag} TempFlag : ${tempFlag}`,
    );
    if (Over === true) {
        console.log("Timer Terminated...");
        // clearInterval(startInterval);
    }
    if (!controlFlag) {
        console.log("Timer Paused...");
        // clearInterval(startInterval);
        clearInterval(timerEvent);
    }
    if (tempFlag === false) {
        timerEvent = setInterval(setTimer, 500, pauseTime, end);
        return;
        // clearInterval(timerEvent);
    }
    timerEvent = setInterval(setTimer, 500, st, end);
    // setInterval(setTimer, 500, pauseTime, end);
}
function getCurrentTIme() {
    return Date.now();
}
function getPausedTime() {
    return pauseTime;
}
function setTimer(startTime, endTime) {
    if (!controlFlag) {
        console.log("Timer Paused...");
        // clearInterval(startInterval);
        clearInterval(timerEvent);
    }
    console.log("Running...");
    let pendingTime = endTime - Date.now();
    if (tempFlag === false) {
        pendingTime = endTime - startTime;
    }
    const milliSecInHr = 60 * 60 * 1000;
    const milliSecInMin = 60 * 1000;
    let hr = Math.floor(pendingTime / milliSecInHr);
    let min = Math.floor((pendingTime % milliSecInHr) / milliSecInMin);
    let sec = Math.floor((pendingTime % milliSecInMin) / 1000);
    let msec = Math.floor(pendingTime % 1000);
    // console.log(hr, min, sec, msec);
    if (hr === 0 && min === 0 && sec === 0) {
        document.getElementById("msecs").innerText = 0;
        Over = true;
    }

    //Update the timer
    hrElem.innerHTML = hr;
    minElem.innerHTML = min;
    secElem.innerHTML = sec;
    millisecElem.innerHTML = msec;
}

function resetTimer() { }

timerInputElem.addEventListener("change", (event) => {
    let value = event.target.value;
    endTime = Date.now() + Number(value * 60 * 1000);
    let startTime = Date.now();
    Over = false;
    console.log("startInterval", startInterval);
    // startInterval = setInterval(startTimer, 500, endTime);
    startTimer(pauseTime, endTime);
});

// function pauseReset(){
controlBtn.addEventListener("click", (event) => {
    // PAUSE
    if (controlFlag) {
        controlFlag = false;

        controlBtn.innerHTML = "Resume";

        // store remaining time
        pauseTime = endTime - Date.now();

        clearInterval(timerEvent);

        tempFlag = false;

        console.log("Paused...");
    }

    // RESUME
    else {
        controlFlag = true;

        controlBtn.innerHTML = "Pause";

        // create new endTime using remaining time
        endTime = Date.now() + pauseTime;

        timerEvent = setInterval(() => {
            setTimer(Date.now(), endTime);
        }, 50);

        tempFlag = true;

        console.log("Resumed...");
    }
});

document.addEventListener("DOMContentLoaded", () => {
    elem = document.getElementById("progress-bar");
    console.log("Doc Loaded");

    timerInputElem = document.getElementById("timePart");
    hrElem = document.getElementById("hrs");
    minElem = document.getElementById("mins");
    secElem = document.getElementById("secs");
    millisecElem = document.getElementById("msecs");
    controlBtn = document.getElementById("pause-timer-btn");
    // setInterval(updateTimer, 1000);
});
