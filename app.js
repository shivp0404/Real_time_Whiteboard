const express = require("express");
const http = require("http")
const socket = require('./board')
const {Server} = require("socket.io")
const app = express();
const ExpressHttpServer = http.createServer(app);

const io = new Server(ExpressHttpServer,{
    cors:process.env.FRONTEND
}) 


app.use(express.json());
socket(io)
app.get('/',(req,res)=>{
    res.status(200).json("backend ")
})





module.exports = ExpressHttpServer