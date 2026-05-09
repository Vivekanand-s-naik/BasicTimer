const startTime = new Date('2026-01-01T00:00:00').getTime();  
const endTime = new Date('2027-01-01T01:00:00').getTime();
let elem;
console.log(elem)

console.log(new Date(startTime));
console.log(new Date(endTime));

function getData(){
    let now = new Date().getTime();

    let coveredTime = now - startTime; 
    let pendingTime = endTime - now;

    //convert Millisec to time units
    let milliSecDay = 24 * 60 * 60 * 1000;
    let milliSecHr = 60 * 60 * 1000;
    let milliSecSec = 60 * 1000;

    let days = Math.floor(pendingTime / milliSecDay);
    let hrs = Math.floor((pendingTime % milliSecDay) / milliSecHr);
    let mins = Math.floor((pendingTime % milliSecHr) / milliSecSec); 
    let sec = Math.floor((pendingTime % milliSecSec) / 1000);

    //get Percentage of covered
    let totalTime = endTime - startTime;
    let per = (coveredTime/totalTime) * 100;
    return [days, hrs, mins, sec, per];
}

function updateTimer(){
    let res = getData();
    document.getElementById('days').innerText = res[0];
    document.getElementById('hours').innerText = res[1];
    document.getElementById('minutes').innerText = res[2];
    document.getElementById('seconds').innerText = res[3];
    // document.getElementById('progress-bar').style.width = res[4]+'%';
    // document.getElementById('progress-bar').style.width = res[4]+'%';
    elem.style.width = `${res[4]}%`;
    console.log(res[4]);
}


document.addEventListener('DOMContentLoaded', ()=>{
    elem = document.getElementById('progress-bar');
    console.log("Doc Loaded");
    setInterval(updateTimer, 1000);

});