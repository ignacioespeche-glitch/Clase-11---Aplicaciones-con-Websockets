const socket = io();

let user;

Swal.fire({
  title: "Identificate",
  input: "text",
  text: "Ingresá tu nombre de usuario",
  inputValidator: value => {
    return !value && "Tenés que escribir un nombre";
  },
  allowOutsideClick: false
}).then(result => {
  user = result.value;
  socket.emit("userConnected", user);
});

const chatBox = document.getElementById("chatBox");
const messages = document.getElementById("messages");

chatBox.addEventListener("keyup", event => {
  if (event.key === "Enter" && chatBox.value.trim() !== "") {
    socket.emit("message", {
      user,
      message: chatBox.value
    });
    chatBox.value = "";
  }
});

socket.on("messageLogs", data => {
  messages.innerHTML = "";
  data.forEach(msg => {
    messages.innerHTML += `<p><strong>${msg.user}:</strong> ${msg.message}</p>`;
  });
});
socket.on("newUser", user => {
  Swal.fire({
    toast: true,
    position: "top-end",
    icon: "info",
    title: `${user} se unió al chat`,
    showConfirmButton: false,
    timer: 3000
  });
});
