const socketJoin = (io)=>{
const rooms = {};
const roomStrokes = {};

io.on("connection", (socket) => {
console.log("Socket connected")
  socket.on("join-room", ({ room, name }) => {
    socket.join(room);
    socket.room = room;
    socket.name = name;

    if (!rooms[room]) rooms[room] = [];
    if (!roomStrokes[room]) roomStrokes[room] = [];

    rooms[room].push(name);

    io.to(room).emit("users", rooms[room]);
    socket.emit("load-strokes", roomStrokes[room]);
  });

  socket.on("start-draw", (data) => {
    roomStrokes[socket.room].push({ type: "start", ...data });
    socket.to(socket.room).emit("start-draw", data);
  });

  socket.on("draw", (data) => {
    roomStrokes[socket.room].push({ type: "draw", ...data });
    socket.to(socket.room).emit("draw", data);
  });

  // 🧹 CLEAR BOARD
  socket.on("clear-board", () => {
    roomStrokes[socket.room] = []; // reset history
    io.to(socket.room).emit("clear-board");
  });

  // 🖱️ CURSOR TRACKING
  socket.on("cursor-move", (data) => {
    socket.to(socket.room).emit("cursor-move", {
      ...data,
      name: socket.name
    });
  });

  socket.on("disconnect", () => {
    const room = socket.room;
    if (room && rooms[room]) {
      rooms[room] = rooms[room].filter((n) => n !== socket.name);
      io.to(room).emit("users", rooms[room]);
    }
  });

});
}

module.exports = socketJoin