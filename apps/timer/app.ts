// 第19週：タイマー/ストップウォッチアプリ - 設計と基本実装（開始コード）
// ここから一緒に実装していきます
const displayEl = document.getElementById("display") as HTMLDivElement;
const startBtn = document.getElementById("startBtn") as HTMLButtonElement;
const stopBtn = document.getElementById("stopBtn") as HTMLButtonElement;
const resetBtn = document.getElementById("resetBtn") as HTMLButtonElement;
const stopwatchModeBtn = document.getElementById("stopwatchMode") as HTMLButtonElement;
const timerModeBtn = document.getElementById("timerMode") as HTMLButtonElement;
const minutesInput = document.getElementById("minutes") as HTMLInputElement;
const secondsInput = document.getElementById("seconds") as HTMLInputElement;
const setTimerBtn = document.getElementById("setTimerBtn") as HTMLButtonElement;
let timerDuration: number = 0;
let remainingTime: number = 0;


function formatTime(seconds: number): string {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    // padStart(2, "0")：2桁になるまで、左を "0" で埋める
    return [hours, minutes, secs]
    .map(n => String(n).padStart(2, "0"))
    .join(":");
    }


    let isRunning: boolean = false;
    let elapsedTime: number = 0;
    let intervalId: number | null = null;
    

   
type Mode = "stopwatch" | "timer";
let mode: Mode = "stopwatch";
function start(): void {
if (isRunning) return;
isRunning = true;
intervalId = setInterval(() => {
if (mode === "stopwatch") {
elapsedTime++;
} else {
remainingTime--;
if (remainingTime <= 0) {
stop();
remainingTime = 0;
playAlarm();
}
}
updateDisplay();
}, 1000);
updateButtons();
}

function updateDisplay(): void {
    const time = mode === "stopwatch" ? elapsedTime : remainingTime;
    displayEl.textContent = formatTime(time);
    // 残り10秒以下で警告
    if (mode === "timer" && remainingTime <= 10 && remainingTime > 0) {
    displayEl.classList.add("warning");
    } else {
    displayEl.classList.remove("warning");
    }
}

startBtn.addEventListener("click", start);
updateDisplay();

function stop(): void {
    if (!isRunning) return;
    isRunning = false;
    if (intervalId !== null) {
    clearInterval(intervalId);
    intervalId = null;
    }
    updateButtons();
    }


// 前週の reset() も、書き換える（入れ替える）
function reset(): void {
    stop();
    if (mode === "stopwatch") {
    elapsedTime = 0;
    } else {
    remainingTime = timerDuration;
    }
    updateDisplay();
    updateButtons();
}
function playAlarm(): void {
    alert(" 時間です！");
    }
    
    


// updateButtons() と stop() も、書き換える（入れ替える）
function updateButtons(): void {
    if (isRunning) {
    startBtn.disabled = true;
    stopBtn.disabled = false;
    resetBtn.disabled = true;
    setTimerBtn.disabled = true;
    } else {
    startBtn.disabled = false;
    stopBtn.disabled = true;
    resetBtn.disabled = (mode === "stopwatch" ? elapsedTime === 0 : remainingTime === 0);
    setTimerBtn.disabled = false;
    }
    }

function setTimer(): void {
    const minutes = parseInt(minutesInput.value);
    const seconds = parseInt(secondsInput.value);
    if (isNaN(minutes) || isNaN(seconds)) {
    alert("数値を入力してください");
    return;
    }
    if (minutes < 0 || seconds < 0) {
    alert("正の数を入力してください");
    return;
    }
    if (minutes === 0 && seconds === 0) {
    alert("0より大きい時間を設定してください");
    return;
    }
    timerDuration = minutes * 60 + seconds;
    remainingTime = timerDuration;
    updateDisplay();
    }

    function switchMode(newMode: Mode): void {
        if (isRunning) {
        alert("停止してからモードを切り替えてください");
        return;
        }
        mode = newMode;
    reset();
    updateUI();
    }


    function updateUI(): void {
        if (mode === "stopwatch") {
        document.getElementById("timerSettings")!.style.display = "none";
        stopwatchModeBtn.classList.add("active");
        timerModeBtn.classList.remove("active");
        } else {
        document.getElementById("timerSettings")!.style.display = "block";
        stopwatchModeBtn.classList.remove("active");
        timerModeBtn.classList.add("active");
        }
        updateDisplay();
        updateButtons();
        }

stopBtn.addEventListener("click", stop);
resetBtn.addEventListener("click", reset);

updateButtons();

stopwatchModeBtn.addEventListener("click", () => switchMode("stopwatch"));
timerModeBtn.addEventListener("click", () => switchMode("timer"));
setTimerBtn.addEventListener("click", setTimer);
updateUI();