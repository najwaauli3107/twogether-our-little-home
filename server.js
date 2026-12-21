const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const crypto = require("crypto");

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

app.use(express.static("public"));
app.get("/health", (_req, res) => res.json({ ok: true, game: "TWOGETHER" }));

const rooms = new Map();
const MAX_PLAYERS = 2;

function makeCode() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i++) code += alphabet[crypto.randomInt(alphabet.length)];
  return code;
}
function publicRoom(room) {
  return {
    code: room.code,
    players: [...room.players.values()].map(p => ({
      id: p.id, name: p.name, x: p.x, z: p.z, rotation: p.rotation,
      look: p.look
    }))
  };
}
function leaveRoom(socket) {
  const code = socket.data.roomCode;
  if (!code) return;
  const room = rooms.get(code);
  if (room) {
    room.players.delete(socket.id);
    socket.to(code).emit("playerLeft", { id: socket.id });
    if (room.players.size === 0) rooms.delete(code);
    else io.to(code).emit("roomState", publicRoom(room));
  }
  socket.leave(code);
  socket.data.roomCode = null;
}

io.on("connection", socket => {
  socket.on("createRoom", ({ name } = {}, reply = () => {}) => {
    leaveRoom(socket);
    let code;
    do { code = makeCode(); } while (rooms.has(code));
    const room = { code, players: new Map() };
    room.players.set(socket.id, {
      id: socket.id, name: String(name || "Pemain 1").slice(0, 18),
      x: 0, z: 0, rotation: 0, look: { color: "#d9b49a" }
    });
    rooms.set(code, room);
    socket.join(code);
    socket.data.roomCode = code;
    reply({ ok: true, code, playerId: socket.id, room: publicRoom(room) });
  });

  socket.on("joinRoom", ({ code, name } = {}, reply = () => {}) => {
    leaveRoom(socket);
    code = String(code || "").trim().toUpperCase();
    const room = rooms.get(code);
    if (!room) return reply({ ok: false, error: "Kode undangan tidak ditemukan." });
    if (room.players.size >= MAX_PLAYERS) return reply({ ok: false, error: "Rumah sudah penuh (maksimal 2 pemain)." });
    room.players.set(socket.id, {
      id: socket.id, name: String(name || "Pemain 2").slice(0, 18),
      x: 1.5, z: 0, rotation: 0, look: { color: "#a9b9df" }
    });
    socket.join(code);
    socket.data.roomCode = code;
    io.to(code).emit("roomState", publicRoom(room));
    reply({ ok: true, code, playerId: socket.id, room: publicRoom(room) });
  });

  socket.on("playerMove", data => {
    const code = socket.data.roomCode;
    const room = rooms.get(code);
    if (!room || !data) return;
    const p = room.players.get(socket.id);
    if (!p) return;
    p.x = Math.max(-30, Math.min(30, Number(data.x) || 0));
    p.z = Math.max(-30, Math.min(30, Number(data.z) || 0));
    p.rotation = Number(data.rotation) || 0;
    socket.to(code).emit("playerMoved", {
      id: socket.id, x: p.x, z: p.z, rotation: p.rotation
    });
  });

  socket.on("chatMessage", ({ text } = {}) => {
    const code = socket.data.roomCode;
    const room = rooms.get(code);
    if (!room) return;
    const p = room.players.get(socket.id);
    const message = String(text || "").trim().slice(0, 240);
    if (!p || !message) return;
    io.to(code).emit("chatMessage", {
      id: crypto.randomUUID(), name: p.name, text: message, time: Date.now()
    });
  });

  socket.on("disconnect", () => leaveRoom(socket));
});

const port = process.env.PORT || 10000;
server.listen(port, "0.0.0.0", () => console.log(`TWOGETHER listening on ${port}`));