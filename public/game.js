const socket = io();

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const player = {
  x: Math.random() * 400,
  y: Math.random() * 300,
  size: 30,
  speed: 3,
};

let players = {};
const keys = {};
let myPlayerId;

document.addEventListener('keydown', (e) => keys[e.key.toLowerCase()] = true);
document.addEventListener('keyup', (e) => keys[e.key.toLowerCase()] = false);

socket.on('connect', () => {
  myPlayerId = socket.id;
});

socket.on('players', (serverPlayers) => {
  players = serverPlayers;

  if (players[myPlayerId]) {
    player.x = players[myPlayerId].x;
    player.y = players[myPlayerId].y;
  }

  updateStatus(players);
});

function updateStatus(players) {
  const taggerEntry = Object.entries(players).find(([id, p]) => p.isTagger);
  const taggerId = taggerEntry ? taggerEntry[0] : 'Nenhum';
  document.getElementById('status').innerText = `Pegador: ${taggerId}`;
}


function update() {
  let dx = 0, dy = 0;
  if (keys['w']) dy -= 1;
  if (keys['s']) dy += 1;
  if (keys['a']) dx -= 1;
  if (keys['d']) dx += 1;

  if (dx !== 0 || dy !== 0) {
    const len = Math.sqrt(dx * dx + dy * dy);
    dx = (dx / len) * player.speed;
    dy = (dy / len) * player.speed;

    player.x += dx;
    player.y += dy;

    socket.emit('move', { x: player.x, y: player.y });
  }
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (const id in players) {
    const p = players[id];
    ctx.fillStyle = p.isTagger ? 'red' : 'green';
    ctx.fillRect(p.x, p.y, 30, 30);

    ctx.fillStyle = 'white';
    ctx.font = '12px Arial';
    ctx.fillText(id === myPlayerId ? 'Você' : id, p.x, p.y - 5);
  }
}

function gameLoop() {
  update();
  draw();
  requestAnimationFrame(gameLoop);
}

gameLoop();
