require("dotenv").config();
const app = require("./src/main");
const dbConnection =require("./src/db/db");
const port = 3000;

dbConnection();

app.listen(port , ()=>{
    console.log("Server started at port ",port);
})