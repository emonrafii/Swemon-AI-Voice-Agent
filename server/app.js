require("dotenv").config();
const express = require("express");
const app = express();
const mongoose = require("mongoose");
mongoose.connect(process.env.MONGO_URI);
const cors = require("cors");
const cookieParser = require('cookie-parser')
const http = require("http");
const { WebSocketServer } = require("ws");
const mediaStream = require('./websocket/mediaStream')
const authRoutes = require("./routes/auth");
const dashboardRoutes = require("./routes/dashboard");
const knowledgeRoutes = require("./routes/knowledge");
const callRoutes = require("./routes/call");
app.use(cors({
    origin: "http://localhost:3000",
    credentials: true
}));

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use("/auth", authRoutes);
app.use("/dashboard", dashboardRoutes);
app.use("/knowledge", knowledgeRoutes);
app.use("/", callRoutes);

const server = http.createServer(app);
const wss = new WebSocketServer({
    server,
    path: "/media",
});
wss.on("connection",(ws,req)=>{mediaStream(ws,req);});
server.listen(process.env.PORT, () => {
    console.log(`Server running on ${process.env.PORT}`);
});