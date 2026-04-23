// =====================
//   DATA
// =====================

const participants = [
  { name: "Arjun S",  init: "AS", color: "#7fff6e", bg: "rgba(127,255,110,0.15)", task: "DSA revision",   progress: 72, status: "focus" },
  { name: "Meera K",  init: "MK", color: "#6eb8ff", bg: "rgba(110,184,255,0.15)", task: "Essay draft",    progress: 45, status: "focus" },
  { name: "You",      init: "YU", color: "#fff",    bg: "rgba(255,255,255,0.1)",  task: "Focus Room UI",  progress: 60, status: "focus" },
  { name: "Riya P",   init: "RP", color: "#ff6eb0", bg: "rgba(255,110,176,0.15)", task: "Calculus pset",  progress: 88, status: "focus" },
  { name: "Dev M",    init: "DM", color: "#ffd93d", bg: "rgba(255,217,61,0.15)",  task: "Reading paper",  progress: 0,  status: "break" },
  { name: "Ananya R", init: "AR", color: "#a78bfa", bg: "rgba(167,139,250,0.15)", task: "React project",  progress: 30, status: "focus" },
];

const leaderboardData = [
  { name: "Riya P",   init: "RP", color: "#ff6eb0", bg: "rgba(255,110,176,0.15)", hours: "6.2h", rank: "🥇" },
  { name: "Ananya R", init: "AR", color: "#a78bfa", bg: "rgba(167,139,250,0.15)", hours: "5.8h", rank: "🥈" },
  { name: "You",      init: "YU", color: "#fff",    bg: "rgba(255,255,255,0.1)",  hours: "4.3h", rank: "🥉" },
  { name: "Arjun S",  init: "AS", color: "#7fff6e", bg: "rgba(127,255,110,0.15)", hours: "3.9h", rank: "4"  },
  { name: "Meera K",  init: "MK", color: "#6eb8ff", bg: "rgba(110,184,255,0.15)", hours: "2.1h", rank: "5"  },
];

const feedData = [
  { init: "RP", color: "#ff6eb0", bg: "rgba(255,110,176,0.15)", name: "Riya",  msg: "completed a session",    time: "2m ago"  },
  { init: "DM", color: "#ffd93d", bg: "rgba(255,217,61,0.15)",  name: "Dev",   msg: "took a break",            time: "4m ago"  },
  { init: "AS", color: "#7fff6e", bg: "rgba(127,255,110,0.15)", name: "Arjun", msg: "joined the room",         time: "8m ago"  },
  { init: "MK", color: "#6eb8ff", bg: "rgba(110,184,255,0.15)", name: "Meera", msg: "hit a 5-session streak!", time: "15m ago" },
];


// =====================
//   RENDER FUNCTIONS
// =====================

function renderParticipants() {
  const grid = document.getElementById('participantsGrid');
  grid.innerHTML = participants.map(p => `
    <div class="participant-card ${p.status === 'focus' ? 'focusing' : 'on-break'}">
      <div class="p-top">
        <div class="avatar" style="background:${p.bg};color:${p.color}">${p.init}</div>
        <div class="status-pill ${p.status === 'focus' ? 'focus' : 'break'}">
          ${p.status === 'focus' ? 'FOCUS' : 'BREAK'}
        </div>
      </div>
      <div>
        <div class="p-name">${p.name}</div>
        <div class="p-task">${p.task}</div>
      </div>
      <div class="progress-bar-wrap">
        <div class="progress-bar-fill ${p.status === 'focus' ? 'green' : 'blue'}"
             style="width:${p.progress}%"></div>
      </div>
    </div>
  `).join('');
}

function renderLeaderboard() {
  const lb = document.getElementById('leaderboard');
  lb.innerHTML = leaderboardData.map((p, i) => `
    <div class="lb-item">
      <div class="lb-rank ${i === 0 ? 'gold' : i === 1 ? 'silver' : i === 2 ? 'bronze' : ''}">${p.rank}</div>
      <div class="lb-avatar" style="background:${p.bg};color:${p.color}">${p.init}</div>
      <div class="lb-name">${p.name}</div>
      <div class="lb-hours">${p.hours}</div>
    </div>
  `).join('');
}

function renderFeed() {
  const feed = document.getElementById('activityFeed');
  feed.innerHTML = feedData.map(f => `
    <div class="feed-item">
      <div class="feed-avatar" style="background:${f.bg};color:${f.color}">${f.init}</div>
      <div class="feed-text"><span>${f.name}</span> ${f.msg}</div>
      <div class="feed-time">${f.time}</div>
    </div>
  `).join('');
}


// =====================
//   TIMER
// =====================

const CIRCUMFERENCE = 2 * Math.PI * 85; // ~534

let totalSeconds     = 25 * 60;
let remainingSeconds = 24 * 60 + 13;
let isRunning        = false;
let interval         = null;

function updateRing() {
  const pct    = remainingSeconds / totalSeconds;
  const offset = CIRCUMFERENCE * (1 - pct);
  document.getElementById('ringFill').style.strokeDashoffset = offset;
}

function updateDisplay() {
  const m = Math.floor(remainingSeconds / 60).toString().padStart(2, '0');
  const s = (remainingSeconds % 60).toString().padStart(2, '0');
  document.getElementById('timerDisplay').textContent = `${m}:${s}`;
  updateRing();
}

function tick() {
  if (remainingSeconds > 0) {
    remainingSeconds--;
    updateDisplay();
  } else {
    clearInterval(interval);
    isRunning = false;
    document.getElementById('playBtn').textContent   = '▶';
    document.getElementById('timerPhase').textContent = 'DONE!';
  }
}

function startTimer() {
  interval  = setInterval(tick, 1000);
  isRunning = true;
  document.getElementById('playBtn').textContent   = '⏸';
  document.getElementById('timerPhase').textContent = 'FOCUSING';
}

function toggleTimer() {
  if (isRunning) {
    clearInterval(interval);
    isRunning = false;
    document.getElementById('playBtn').textContent   = '▶';
    document.getElementById('timerPhase').textContent = 'PAUSED';
  } else {
    startTimer();
  }
}

function restartTimer() {
  clearInterval(interval);
  isRunning        = false;
  remainingSeconds = totalSeconds;
  document.getElementById('playBtn').textContent   = '▶';
  document.getElementById('timerPhase').textContent = 'READY';
  updateDisplay();
}

function skipTimer() {
  clearInterval(interval);
  remainingSeconds = 0;
  isRunning        = false;
  document.getElementById('playBtn').textContent   = '▶';
  document.getElementById('timerPhase').textContent = 'SKIPPED';
  updateDisplay();
}

function setMode(el, time) {
  document.querySelectorAll('.mode-pill').forEach(p => p.classList.remove('active'));
  el.classList.add('active');
  clearInterval(interval);
  isRunning = false;

  const [m, s]     = time.split(':').map(Number);
  totalSeconds      = m * 60 + s;
  remainingSeconds  = totalSeconds;

  document.getElementById('playBtn').textContent   = '▶';
  document.getElementById('timerPhase').textContent = 'READY';
  updateDisplay();
}


// =====================
//   MODAL
// =====================

function openModal() {
  document.getElementById('modalOverlay').classList.add('open');
}

function closeModalOutside(e) {
  if (e.target === document.getElementById('modalOverlay')) {
    document.getElementById('modalOverlay').classList.remove('open');
  }
}

function joinRoom(name) {
  // Future: switch active room and sync via WebSocket
  console.log(`Joining room: ${name}`);
  document.getElementById('modalOverlay').classList.remove('open');
}


// =====================
//   LIVE PROGRESS SIMULATION
// =====================

setInterval(() => {
  participants.forEach(p => {
    if (p.status === 'focus' && p.name !== 'You') {
      p.progress = Math.min(100, p.progress + Math.random() * 0.5);
    }
  });
  renderParticipants();
}, 4000);


// =====================
//   INIT
// =====================

renderParticipants();
renderLeaderboard();
renderFeed();
startTimer();
updateDisplay();