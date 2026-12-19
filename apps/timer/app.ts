// HTML要素の取得
const displayEl = document.getElementById('display') as HTMLDivElement
const startBtn = document.getElementById("startBtn") as HTMLButtonElement
const stopBtn = document.getElementById("stopBtn") as HTMLButtonElement
const resetBtn = document.getElementById("resetBtn") as HTMLButtonElement
const stopwatchModeBtn = document.getElementById("stopwatchMode") as HTMLButtonElement
const timerModeBtn = document.getElementById("timerMode") as HTMLButtonElement
const minutesInput = document.getElementById("minutes") as HTMLInputElement
const secondsInput = document.getElementById("seconds") as HTMLInputElement
const setTimerBtn = document.getElementById("setTimerBtn") as HTMLButtonElement

// 型
type Mode = "stopwatch" | "timer"

// グローバル変数
let isRunning: boolean = false
let elapsedTime: number = 0
let intervalId: number | null = null
let timerDuration: number = 0
let remainingTime: number = 0
let mode: Mode = "stopwatch"

// 関数

function start(): void {
  // 既に動いている場合は何もしない
  if (isRunning) return

  isRunning = true

  intervalId = setInterval(() => {
    if (mode === "stopwatch") {
      elapsedTime++
    } else {
      remainingTime--

      if (remainingTime <= 0) {
        stop()
        remainingTime = 0
        playAlarm()
      }
    }

    updateDisplay()
  }, 1000)

  updateButtons()
}

function stop(): void {
  // 動いていない場合は何もしない
  if (!isRunning) return

  isRunning = false

  if (intervalId !== null) {
    clearInterval(intervalId)
    intervalId = null
  }

  updateButtons()
}

function reset(): void {
  // まず停止
  stop()

  if (mode === "stopwatch") {
    // 経過時間をリセット
    elapsedTime = 0
  } else {
    remainingTime = timerDuration
  }

  updateDisplay()
  updateButtons()
}

function playAlarm(): void {
  alert("⏰ 時間です！")
}

function updateDisplay(): void {
  const time = mode === "stopwatch" ? elapsedTime : remainingTime
  displayEl.textContent = formatTime(time)

  // タイマーモードで、残り10秒以下の場合は警告を出す
  if (mode === "timer" && remainingTime <= 10 && remainingTime > 0) {
    displayEl.classList.add("warning")
  } else {
    displayEl.classList.remove("warning")
  }
}

function updateButtons(): void {
  if (isRunning) {
    // Stopボタンが有効、Startボタン / Resetボタンが無効
    startBtn.disabled = true
    stopBtn.disabled = false
    resetBtn.disabled = true
    // タイマー設定ボタンも無効にする
    setTimerBtn.disabled = true
  } else {
    // Stopボタンが無効、Startボタンが有効、Resetボタンは経過時間が0でなければ有効
    startBtn.disabled = false
    stopBtn.disabled = true
    resetBtn.disabled = elapsedTime === 0
    // タイマー設定ボタンは有効にする
    setTimerBtn.disabled = false
  }
}

/**
 * 秒数を "HH:MM:SS" 形式の文字列に変換する関数
 *
 * @param seconds
 * @returns "HH:MM:SS" 形式の文字列
 */
function formatTime(seconds: number): string {
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const secs = seconds % 60

  // padStart(2, "0"): 2桁になるまで、左を "0" で埋める
  return [hours, minutes, secs]
    .map(n => String(n).padStart(2, "0"))
    .join(":")
}

function setTimer(): void {
  const minutes = parseInt(minutesInput.value)
  const seconds = parseInt(secondsInput.value)

  if (isNaN(minutes) || isNaN(seconds)) {
    alert("数値を入力してください")
    return
  }

  if (minutes < 0 || seconds < 0) {
    alert("正の数を入力してください")
    return
  }

  if (minutes === 0 && seconds === 0) {
    alert("0より大きい時間を設定してください")
    return
  }

  timerDuration = minutes * 60 + seconds
  remainingTime = timerDuration
  updateDisplay()
}

function switchMode(newMode: Mode): void {
  if (isRunning) {
    alert("停止してからモードを切り替えてください")
    return
  }

  mode = newMode
  reset()
  updateUI()
}

function updateUI(): void {
  if (mode === "stopwatch") {
    document.getElementById("timerSettings")!.style.display = "none"
    stopwatchModeBtn.classList.add("active")
    timerModeBtn.classList.remove("active")
  } else {
    document.getElementById("timerSettings")!.style.display = "block"
    stopwatchModeBtn.classList.remove("active")
    timerModeBtn.classList.add("active")
  }
}

// イベントリスナーの登録
startBtn.addEventListener("click", start)
stopBtn.addEventListener("click", stop)
resetBtn.addEventListener("click", reset)
stopwatchModeBtn.addEventListener("click", () => switchMode("stopwatch"))
timerModeBtn.addEventListener("click", () => switchMode("timer"))
setTimerBtn.addEventListener("click", setTimer)

updateUI()