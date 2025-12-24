// Conexión con el servidor
const socket = io();

// Referencias DOM
const homeScreen = document.getElementById('homeScreen');
const hostSection = document.getElementById('hostSection');
const playerSection = document.getElementById('playerSection');

const btnHost = document.getElementById('btnHost');
const btnPlayer = document.getElementById('btnPlayer');

const btnBackFromHost = document.getElementById('btnBackFromHost');
const btnBackFromPlayer = document.getElementById('btnBackFromPlayer');

const modeSelect = document.getElementById('modeSelect');
const difficultySelect = document.getElementById('difficultySelect');
const playerCountSpan = document.getElementById('playerCount');
const playersList = document.getElementById('playersList');
const btnStartGame = document.getElementById('btnStartGame');
const btnEndGame = document.getElementById('btnEndGame');

const roundNumberSpan = document.getElementById('roundNumber');

const playerNameInput = document.getElementById('playerNameInput');
const btnJoinRoom = document.getElementById('btnJoinRoom');
const playerInfo = document.getElementById('playerInfo');
const secretWord = document.getElementById('secretWord');
const roleMessage = document.getElementById('roleMessage');
const turnPositionInfo = document.getElementById('turnPositionInfo');

const timerDisplays = document.querySelectorAll('.timerDisplay');

// Orden de turnos (solo host)
const turnOrderBox = document.getElementById('turnOrderBox');
const turnOrderList = document.getElementById('turnOrderList');

// Orden de turnos (jugador)
const playerTurnOrderBox = document.getElementById('playerTurnOrderBox');
const playerTurnOrderList = document.getElementById('playerTurnOrderList');

// Estado
let isHost = false;
let currentRound = 0;
let timerInterval = null;

// Helpers para mostrar pantallas
function showHome() {
  homeScreen.classList.remove('hidden');
  hostSection.classList.add('hidden');
  playerSection.classList.add('hidden');
  stopTimer();
  updateTimerDisplay(300); // 5 minutos por defecto
  roundNumberSpan.textContent = '0';
  playerInfo.classList.add('hidden');
  playersList.innerHTML = '';
  playerCountSpan.textContent = '0';
  playerNameInput.value = '';
  roleMessage.textContent = '';
  secretWord.textContent = '----';
  if (turnPositionInfo) {
    turnPositionInfo.textContent = '';
  }
  // Rehabilitamos el botón de unirse y el input
  btnJoinRoom.disabled = false;
  playerNameInput.disabled = false;
  isHost = false;
  // Ocultar y limpiar orden de turnos
  if (turnOrderBox) {
    turnOrderBox.classList.add('hidden');
  }
  if (turnOrderList) {
    turnOrderList.innerHTML = '';
  }
  if (playerTurnOrderBox) playerTurnOrderBox.classList.add('hidden');
  if (playerTurnOrderList) playerTurnOrderList.innerHTML = '';
}

function showHost() {
  homeScreen.classList.add('hidden');
  hostSection.classList.remove('hidden');
  playerSection.classList.add('hidden');
}

function showPlayer() {
  homeScreen.classList.add('hidden');
  hostSection.classList.add('hidden');
  playerSection.classList.remove('hidden');
}

// Timer
function updateTimerDisplay(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  const text = `${m}:${String(s).padStart(2, '0')}`;
  timerDisplays.forEach(el => {
    el.textContent = text;
  });
}

function startTimer(durationSeconds = 300) {
  stopTimer();
  let remaining = durationSeconds;
  updateTimerDisplay(remaining);

  timerInterval = setInterval(() => {
    remaining--;
    if (remaining < 0) {
      stopTimer();
      return;
    }
    updateTimerDisplay(remaining);
  }, 1000);
}

function stopTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

// Eventos de botones principales
btnHost.addEventListener('click', () => {
  console.log('Host elegido');
  isHost = true;
  showHost();
  socket.emit('registerHost');
});

btnPlayer.addEventListener('click', () => {
  console.log('Jugador elegido');
  isHost = false;
  showPlayer();
});

// Botones "Atrás"
btnBackFromHost.addEventListener('click', () => {
  if (isHost) {
    socket.emit('endGame');
  } else {
    showHome();
  }
});

btnBackFromPlayer.addEventListener('click', () => {
  socket.emit('leaveGame');
  showHome();
});

// Unirse como jugador
btnJoinRoom.addEventListener('click', () => {
  const name = playerNameInput.value.trim();
  if (!name) {
    alert('Pon un nombre');
    return;
  }
  socket.emit('joinAsPlayer', { playerName: name });
});

// Iniciar / siguiente ronda (solo host)
btnStartGame.addEventListener('click', () => {
  if (!isHost) {
    alert('Solo el host puede iniciar la ronda');
    return;
  }
  const mode = modeSelect.value;
  const difficulty = difficultySelect.value;
  socket.emit('startGame', { mode, difficulty });
});

// Finalizar partida (botón explícito)
btnEndGame.addEventListener('click', () => {
  if (!isHost) {
    alert('Solo el host puede finalizar la partida');
    return;
  }
  socket.emit('endGame');
});

// Eventos desde el servidor
socket.on('hostRegistered', () => {
  console.log('Host registrado en el servidor');
});

socket.on('playerListUpdate', ({ players }) => {
  playerCountSpan.textContent = players.length;
  playersList.innerHTML = '';
  players.forEach(p => {
    const li = document.createElement('li');
    li.textContent = p.name;
    playersList.appendChild(li);
  });
});

socket.on('joinedAsPlayer', () => {
  console.log('Jugador unido correctamente');
  playerInfo.classList.add('hidden'); // hasta que empiece la ronda
  btnJoinRoom.disabled = true;
  playerNameInput.disabled = true;
});

socket.on('errorMessage', ({ message }) => {
  alert(message);
});

// El servidor avisa cuando empieza una ronda nueva
socket.on('roundStarted', ({ roundNumber }) => {
  console.log('Ronda iniciada:', roundNumber);
  currentRound = roundNumber;
  roundNumberSpan.textContent = String(currentRound);
  btnStartGame.textContent = currentRound === 1 ? 'Iniciar ronda' : 'Siguiente ronda';
  startTimer(300); // 5 minutos
});

// Orden de turnos: se muestra SOLO en el host y de forma fija
socket.on('turnOrder', ({ order }) => {
  // HOST: lista fija como antes
  if (isHost) {
    if (turnOrderBox && turnOrderList) {
      turnOrderList.innerHTML = '';
      order.forEach((name) => {
        const li = document.createElement('li');
        li.textContent = name;
        turnOrderList.appendChild(li);
      });
      turnOrderBox.classList.remove('hidden');
    }
    return;
  }

  // JUGADOR: mostrar orden y luego resaltamos tu puesto cuando lo sepamos
  if (playerTurnOrderBox && playerTurnOrderList) {
    playerTurnOrderList.innerHTML = '';
    order.forEach((name) => {
      const li = document.createElement('li');
      li.textContent = name;
      playerTurnOrderList.appendChild(li);
    });
    playerTurnOrderBox.classList.remove('hidden');
  }
});

// Resumen de impostores al final (solo host, modo multiImpostors)
socket.on('impostorSummary', ({ count, names }) => {
  if (!isHost) return;
  const lista = names.length ? names.join(', ') : 'ninguno';
  alert(`Partida finalizada.\n\nHabía ${count} impostor(es): ${lista}`);
});

socket.on('secretInfo', ({ word, showRole, isImpostor }) => {
  if (!word) {
    secretWord.textContent = 'No tienes palabra';
  } else {
    secretWord.textContent = word;
  }

  if (showRole) {
    roleMessage.textContent = isImpostor
      ? 'Eres el impostor 🤫'
      : 'No eres el impostor';
  } else {
    roleMessage.textContent = '';
  }
  playerInfo.classList.remove('hidden');
});

// Cada jugador ve en qué turno va
socket.on('turnPosition', ({ position, total }) => {
  // Solo tiene sentido para jugadores, no para el host
  if (isHost) return;

  if (turnPositionInfo) {
    turnPositionInfo.textContent = `Te ha tocado el turno ${position} de ${total}`;
  } else {
    alert(`Te ha tocado el turno ${position} de ${total}`);
  }

  // Resaltar mi puesto en la lista del orden (jugador)
  if (!isHost && playerTurnOrderList) {
    const items = playerTurnOrderList.querySelectorAll('li');
    items.forEach(li => li.classList.remove('highlight-me'));
    const idx = position - 1;
    if (items[idx]) items[idx].classList.add('highlight-me');
  }
});

// Cuando se termina la partida
socket.on('gameEnded', () => {
  // Jugadores ven el mensaje genérico.
  // El host ya ha visto el resumen de impostores (si aplica).
  if (!isHost) {
    alert('La partida ha finalizado.');
  }
  showHome();
});

// Estado inicial
showHome();
console.log('Cliente cargado');
