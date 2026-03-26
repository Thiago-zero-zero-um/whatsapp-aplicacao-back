const express = require('express');
const http = require('http');
const socketIo = require('socket.io');

const app = express()
const server = http.createServer(app)
const io = socketIo(server)

const port = process.env.PORT || 4000

// on -> escultando - receptor
// emit -> enviando algum dado

const users = []



io.on('connection', (socket) => {
    socket.on("disconnect", () => {
    
    })

     socket.on("join2", (name) => {
    const user = {id: socket.id, name}
    users.push(user)
   // io.emit("message", {name: null, message: `${name} entrou no chat`})
    io.emit("users", users)
   })

    socket.on("message", (message) => {
        io.to("grupo2").except("grupo1").emit("message", message)
    })
    socket.leave("grupo1")
    socket.join("grupo2")
    socket.to("grupo2").emit("message", {name: null, message: "Bem vindo ao chat 2"});


    

   socket.on("join", (name) => {
    const user = {id: socket.id, name}
    users.push(user)
   // io.emit("message", {name: null, message: `${name} entrou no chat`})
    io.emit("users", users)
   })

    socket.on("message", (message) => {
        io.to("grupo1").except("grupo2").emit("message", message)
    })
    socket.leave("grupo2")
    socket.join("grupo1")
    socket.to("grupo1").emit("message", {name: null, message: "Bem vindo ao chat 1"});
})

io.on('connection', (socket) => {
    socket.on("disconnect", () => {
    
    })
    

   socket.on("join2", (name) => {
    const user = {id: socket.id, name}
    users.push(user)
   // io.emit("message", {name: null, message: `${name} entrou no chat`})
    io.emit("users", users)
   })

    socket.on("message", (message) => {
        io.to("grupo2").except("grupo1").emit("message", message)
    })
    socket.leave("grupo1")
    socket.join("grupo2")
    socket.to("grupo2").emit("message", {name: null, message: "Bem vindo ao chat 2"});
})


server.listen(port, () => console.log(`servidor rodando na porta ${port}`))