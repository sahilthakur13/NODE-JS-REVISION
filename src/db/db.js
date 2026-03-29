const monogoose =require("mongoose");

async function dbConnection() {

    try {
        monogoose.connect(process.env.MONGO_URI);
        console.log("MongoDB is connected");
    } catch (error) {
        console.error("Mongodb error :- ",error);
    }
}

module.exports=dbConnection;