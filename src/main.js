const express = require('express');
const app = express();
const cookieParser = require('cookie-parser');
const authRoutes = require("./routes/auth.routes");
const musicRoutes = require("./routes/music.routes");


app.use(express.json());
app.use(cookieParser());


app.use("/api/auth",authRoutes)
app.use("/api/music",musicRoutes);


app.get("/",(req,res)=>{
    res.send("hellow World")
})

module.exports = app

