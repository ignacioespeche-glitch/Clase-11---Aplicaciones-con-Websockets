// imports
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const handlebars = require("express-handlebars");

// app y servidor
const app = express();
const PORT = 8080;
const server = http.createServer(app);
const io = new Server(server);

// handlebars
app.engine("handlebars", handlebars.engine());
app.set("views", "./src/views");
app.set("view engine", "handlebars");

// middlewares
app.use(express.static("./src/public"));

// ruta principal
app.get("/", (req, res) => {
  res.render("index");
});

// sockets
let messages = [];

io.on("connection", socket => {
  console.log("🟢 Usuario conectado");

  socket.on("userConnected", user => {
    socket.broadcast.emit("newUser", user);
    socket.emit("messageLogs", messages);
  });

  socket.on("message", data => {
    messages.push(data);
    io.emit("messageLogs", messages);
  });

  socket.on("disconnect", () => {
    console.log("🔴 Usuario desconectado");
  });
});

// levantar servidor
server.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
