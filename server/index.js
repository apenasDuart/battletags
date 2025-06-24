const express = require('express');
const path = require('path');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, '..', 'public')));

let players = {};

function checkTag() {
  const taggerId = Object.keys(players).find(id => players[id].isTagger);
  if (!taggerId) return;

  const tagger = players[taggerId];

  for (const id in players) {
    if (id !== taggerId) {
      const p = players[id];
      const dx = tagger.x - p.x;
      const dy = tagger.y - p.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < 30) { // supondo que o tamanho do jogador seja 30
        // jogador foi pego, trocar pegador
        players[taggerId].isTagger = false;
        players[id].isTagger = true;
        break;
      }
    }
  }
}

function getRandomPosition() {
  return {
    x: Math.floor(Math.random() * 500),
    y: Math.floor(Math.random() * 400),
  };
}

function assignTagger() {
  const ids = Object.keys(players);
  if (ids.length > 0) {
    const randomId = ids[Math.floor(Math.random() * ids.length)];
    for (const id of ids) {
      players[id].isTagger = (id === randomId);
    }
  }
}

io.on('connection', (socket) => {
  console.log(`Jogador conectado: ${socket.id}`);

  const pos = getRandomPosition();

  players[socket.id] = {
    x: pos.x,
    y: pos.y,
    isTagger: false,
  };

  assignTagger();

  io.emit('players', players);

  socket.on('move', (data) => {
    if (players[socket.id]) {
      players[socket.id].x = data.x;
      players[socket.id].y = data.y;

      checkTag();

      io.emit('players', players);
    }
  });

  socket.on('disconnect', () => {
    delete players[socket.id];
    assignTagger();
    io.emit('players', players);
    console.log(`Jogador desconectado: ${socket.id}`);
  });
});

server.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});

