const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const port = 3000;

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*"} });

const players = {
    'player1': { name: 'Jogador 1', heartRate: 80, speed: 0, position: { x: 50, y: 50 }, heatMap: [] },
    'player2': { name: 'Jogador 2', heartRate: 85, speed: 0, position: { x: 30, y: 40 }, heatMap: [] },
    'player3': { name: 'Jogador 3', heartRate: 75, speed: 0, position: { x: 70, y: 60 }, heatMap: [] }
};

function simulateSensorData(playerId) {
    const player = players[playerId];
    if (!player) return null;

    player.heartRate = Math.floor(Math.random() * 120) + 60;

    player.speed = Math.floor(Math.random() * 36);

    player.position.x = Math.max(0, Math.min(100, player.position.x + (Math.random() - 0.5) * 10));
    player.position.y = Math.max(0, Math.min(100, player.position.y + (Math.random() - 0.5) * 10));

    player.heatMap.push({
        x: player.position.x,
        y: player.position.y,
        timestamp: Date.now(),
        intensity: player.speed
    });

    if (player.heatMap.length > 100) {
        player.heatMap.shift();
    }

    return {
        playerId,
        name: player.name,
        heartRate: player.heartRate,
        speed: player.speed,
        position: player.position,
        heatMap: player.heatMap,
        timestamp: new Date().toISOString()
    };
}

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

io.on('connection', (socket) => {
    console.log(`Cliente conectado: ${socket.id}`);

    socket.on('joinPlayer', (playerId) => {
        if (players[playerId]) {
            socket.join(playerId);
            console.log(`Cliente ${socket.id} entrou na sala do ${players[playerId].name}`);

            const sensorData = simulateSensorData(playerId);
            socket.emit('sensorData', sensorData);
        }
    });

    socket.on('getAllPlayers', () => {
        const allPlayersData = Object.keys(players).map(playerId => simulateSensorData(playerId));
        socket.emit('allPlayersData', allPlayersData);
    });

    socket.on('clearHeatMap', (playerId) => {
        if (players[playerId]) {
            players[playerId].heatMap = [];
            console.log(`Mapa de calor limpo para ${players[playerId].name}`);
        }
    });

    socket.on('disconnect', () => {
        console.log(`Cliente desconectado: ${socket.id}`);
    });
});

setInterval(() => {
    Object.keys(players).forEach(playerId => {
        const sensorData = simulateSensorData(playerId);
        io.to(playerId).emit('sensorData', sensorData);
        io.emit('allPlayersUpdate', sensorData);
    });
}, 2000);

server.listen(port, () => {
    console.log(`Servidor de sensores rodando na porta ${port}`);
});