const showTime = document.getElementById('showTime');
let [seconds,minutes,hours] = [0,0,0];
let timer = null;

function updateTimer(){
    seconds++;
    if(seconds === 60){
        seconds = 0;        
        minutes++;
        if (minutes === 60) {
            minutes = 0;
            hours++;           
        }
    }

    let h = hours < 10 ? "0" + hours : hours;
    let m = minutes < 10 ? "0" + minutes : minutes;
    let s = seconds < 10 ? "0" + seconds : seconds;

    showTime.innerText = `${h}:${m}:${s}`;
}

function startTimer(){

    if (timer != null) {
        clearInterval(timer);
    }
    timer = setInterval(updateTimer,1000);
}

function pauseTimer(){
    clearInterval(timer);
}

function resetTimer(){
    clearInterval(timer);
    [seconds,minutes,hours] = [0,0,0];
    showTime.innerText = "00:00:00";
}