const showTime = document.getElementById('showTime');
const stopWatchIcon = document.getElementById('stopWatchIcon');
let [seconds,minutes,hours] = [0,0,0];
let timer = null;

function StartBounceWatch(){
    stopWatchIcon.classList.remove('opacity-0');
    stopWatchIcon.classList.add('tickBounce-animation');
}

function StopBounceWatch(){
    stopWatchIcon.classList.remove('animate-[dropIn_0.6s_ease-out_1s_forwards]');
    stopWatchIcon.classList.remove('tickBounce-animation');
}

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

    showTime.innerText =
        `${String(hours).padStart(2, '0')}:` +
        `${String(minutes).padStart(2, '0')}:` +
        `${String(seconds).padStart(2, '0')}`;

}

function startTimer(){

    if (timer != null) {
        clearInterval(timer);
    }
    timer = setInterval(updateTimer,1000);
    StartBounceWatch();
}

function pauseTimer(){
    clearInterval(timer );
    StopBounceWatch();
}

function resetTimer(){
    clearInterval(timer);
    [seconds,minutes,hours] = [0,0,0];
    showTime.innerText = "00:00:00";
    StopBounceWatch();
}