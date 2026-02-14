// Tab Elements
const tabs = document.querySelectorAll('.tab');
const tabContents = document.querySelectorAll('.tab-content');

// Current Time Elements
const currentTimeEl = document.getElementById('currentTime');
const currentDateEl = document.getElementById('currentDate');

// Stopwatch Elements
const stopwatchDisplayEl = document.getElementById('stopwatchDisplay');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');
const lapsEl = document.getElementById('laps');

// Timer Elements
const timerSetupEl = document.getElementById('timerSetup');
const timerRunningEl = document.getElementById('timerRunning');
const timerHoursEl = document.getElementById('timerHours');
const timerMinutesEl = document.getElementById('timerMinutes');
const timerSecondsEl = document.getElementById('timerSeconds');
const timerStartBtn = document.getElementById('timerStartBtn');
const timerDisplayEl = document.getElementById('timerDisplay');
const timerPauseBtn = document.getElementById('timerPauseBtn');
const timerResetBtn = document.getElementById('timerResetBtn');
const timerProgressEl = document.getElementById('timerProgress');

// Stopwatch State
let stopwatchInterval = null;
let stopwatchTime = 0;
let isStopwatchRunning = false;
let lapCounter = 0;

// Timer State
let timerInterval = null;
let timerRemaining = 0;
let timerTotal = 0;
let isTimerRunning = false;
let isTimerPaused = false;

// ========== TAB SWITCHING ==========
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const targetTab = tab.dataset.tab;
    
    // Update active tab
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    
    // Update active content
    tabContents.forEach(content => content.classList.remove('active'));
    document.getElementById(`${targetTab}-tab`).classList.add('active');
  });
});

// ========== CURRENT TIME ==========
function updateCurrentTime() {
  const now = new Date();
  
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');
  currentTimeEl.textContent = `${hours}:${minutes}:${seconds}`;
  
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  currentDateEl.textContent = now.toLocaleDateString('en-US', options);
}

updateCurrentTime();
setInterval(updateCurrentTime, 1000);

// ========== STOPWATCH ==========
function formatTime(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const milliseconds = ms % 1000;
  
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(milliseconds).padStart(3, '0')}`;
}

function updateStopwatchDisplay() {
  stopwatchDisplayEl.textContent = formatTime(stopwatchTime);
}

function startStopwatch() {
  if (!isStopwatchRunning) {
    isStopwatchRunning = true;
    const startTime = Date.now() - stopwatchTime;
    
    stopwatchInterval = setInterval(() => {
      stopwatchTime = Date.now() - startTime;
      updateStopwatchDisplay();
    }, 10);
    
    startBtn.disabled = true;
    pauseBtn.disabled = false;
    startBtn.textContent = 'RUNNING';
  }
}

function pauseStopwatch() {
  if (isStopwatchRunning) {
    isStopwatchRunning = false;
    clearInterval(stopwatchInterval);
    startBtn.disabled = false;
    pauseBtn.disabled = true;
    startBtn.textContent = 'RESUME';
    addLap();
  }
}

function resetStopwatch() {
  isStopwatchRunning = false;
  clearInterval(stopwatchInterval);
  stopwatchTime = 0;
  lapCounter = 0;
  updateStopwatchDisplay();
  
  startBtn.disabled = false;
  pauseBtn.disabled = true;
  startBtn.textContent = 'START';
  lapsEl.innerHTML = '';
}

function addLap() {
  if (stopwatchTime > 0) {
    lapCounter++;
    const lapItem = document.createElement('div');
    lapItem.className = 'lap-item';
    
    const lapNumber = document.createElement('span');
    lapNumber.className = 'lap-number';
    lapNumber.textContent = `Lap ${lapCounter}`;
    
    const lapTime = document.createElement('span');
    lapTime.className = 'lap-time';
    lapTime.textContent = formatTime(stopwatchTime);
    
    lapItem.appendChild(lapNumber);
    lapItem.appendChild(lapTime);
    lapsEl.insertBefore(lapItem, lapsEl.firstChild);
  }
}

startBtn.addEventListener('click', startStopwatch);
pauseBtn.addEventListener('click', pauseStopwatch);
resetBtn.addEventListener('click', resetStopwatch);

// ========== COUNTDOWN TIMER ==========
function formatTimerDisplay(seconds) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function updateTimerProgress() {
  const percentage = ((timerTotal - timerRemaining) / timerTotal) * 100;
  timerProgressEl.style.width = `${percentage}%`;
}

function startTimer() {
  const hours = parseInt(timerHoursEl.value) || 0;
  const minutes = parseInt(timerMinutesEl.value) || 0;
  const seconds = parseInt(timerSecondsEl.value) || 0;
  
  timerTotal = hours * 3600 + minutes * 60 + seconds;
  
  if (timerTotal <= 0) {
    alert('Please set a time greater than 0');
    return;
  }
  
  timerRemaining = timerTotal;
  isTimerRunning = true;
  isTimerPaused = false;
  
  // Switch to running view
  timerSetupEl.style.display = 'none';
  timerRunningEl.style.display = 'block';
  
  runTimer();
}

function runTimer() {
  updateTimerDisplay();
  updateTimerProgress();
  
  timerInterval = setInterval(() => {
    if (timerRemaining > 0) {
      timerRemaining--;
      updateTimerDisplay();
      updateTimerProgress();
    } else {
      // Timer finished
      clearInterval(timerInterval);
      isTimerRunning = false;
      timerDisplayEl.textContent = '00:00:00';
      timerPauseBtn.textContent = 'FINISHED';
      timerPauseBtn.disabled = true;
      
      // Play notification sound (beep)
      playNotificationSound();
      
      // Show notification
      if (Notification.permission === 'granted') {
        new Notification('Timer Finished!', {
          body: 'Your countdown timer has completed.',
          icon: 'icon48.png'
        });
      }
    }
  }, 1000);
}

function updateTimerDisplay() {
  timerDisplayEl.textContent = formatTimerDisplay(timerRemaining);
}

function pauseTimer() {
  if (isTimerRunning && !isTimerPaused) {
    clearInterval(timerInterval);
    isTimerPaused = true;
    timerPauseBtn.textContent = 'RESUME';
  } else if (isTimerPaused) {
    isTimerPaused = false;
    timerPauseBtn.textContent = 'PAUSE';
    runTimer();
  }
}

function resetTimer() {
  clearInterval(timerInterval);
  isTimerRunning = false;
  isTimerPaused = false;
  timerRemaining = 0;
  timerTotal = 0;
  
  // Switch back to setup view
  timerRunningEl.style.display = 'none';
  timerSetupEl.style.display = 'block';
  
  timerPauseBtn.textContent = 'PAUSE';
  timerPauseBtn.disabled = false;
  timerProgressEl.style.width = '0%';
}

function playNotificationSound() {
  // Simple beep using Web Audio API
  const audioContext = new (window.AudioContext || window.webkitAudioContext)();
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();
  
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);
  
  oscillator.frequency.value = 800;
  oscillator.type = 'sine';
  
  gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
  
  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + 0.5);
}

timerStartBtn.addEventListener('click', startTimer);
timerPauseBtn.addEventListener('click', pauseTimer);
timerResetBtn.addEventListener('click', resetTimer);

// Request notification permission
if ('Notification' in window && Notification.permission === 'default') {
  Notification.requestPermission();
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
  // Get active tab
  const activeTab = document.querySelector('.tab.active').dataset.tab;
  
  if (activeTab === 'stopwatch') {
    if (e.code === 'Space') {
      e.preventDefault();
      if (isStopwatchRunning) {
        pauseStopwatch();
      } else {
        startStopwatch();
      }
    } else if (e.code === 'KeyR') {
      resetStopwatch();
    } else if (e.code === 'KeyL' && isStopwatchRunning) {
      addLap();
    }
  } else if (activeTab === 'timer') {
    if (e.code === 'Space' && isTimerRunning) {
      e.preventDefault();
      pauseTimer();
    } else if (e.code === 'KeyR') {
      resetTimer();
    }
  }
});
