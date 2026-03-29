const mongoose= require('mongoose');

const userSchema = new mongoose.Schema({
    username:{
        type:String,
        required:true,
        unique:true,
        trim:true
    },
     email:{
        type:String,
        required:true,
        unique:true,
        trim:true
    },
     password:{
        type:String,
        required:true,
        minlenght: 5
    },
    role:{
        type:String,
        enum:['user','artist'],
        default:'user'
    }
},{timestamps:true})

module.exports = mongoose.model("user",userSchema);