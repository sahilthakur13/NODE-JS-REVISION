const userModel = require("../models/user.model");
const bcrypt= require('bcryptjs');
const { jwtSign } = require("../utils/jwt.utils");

async function registerHandler(req,res) {
    try {
        const {username,email,password,role="user"}=req.body;

    if(!username || !email || !password){
        return res.status(400).json({
            message:"All fields are required",
            success:false
        })
    }

    const isAlreadyExist = await userModel.findOne({
        $or:[{username},{email}]
    })

    if(isAlreadyExist){
        return res.status(401).json({message:"User already Exist"})
    }

    const hashPassword = await bcrypt.hash(password,10);
    const user = await userModel.create({
         username,
        email,
        password : hashPassword,
        role
    })
    
    if (!process.env.JWT_SECRET_KEY) {
      throw new Error("JWT secret missing");
    }

    const token = jwtSign({ 
        id:user._id,
       role:user.role
    });

        res.cookie("token",token,{
        httpOnly:true,
        secure:false, // for production true
        // secure: false → HTTP + HTTPS dono pe chalegi (dev environment)
        // secure: true → sirf HTTPS pe chalegi
    });
    res.status(201).json({
        message:"User created Successfully"
    })
    
    } catch (error) {
      console.error(error);
      return res.status(500).json({
        success:false,
        message:error.message || "Internal Server Error"
      })  
    }
}

async function loginHandler(req,res) {
  try{
      const {username,email,password} =req.body;

   const user= await userModel.findOne({
        $or:[{username},{email}]
    })
    
    if(!user) return res.status(401).json({message:"Invalid Credential"});

    const isPasswordCorrect = await bcrypt.compare(password,user.password);

    if(!isPasswordCorrect) return res.status(401).json({message:"Password is incorrect"});

    console.log("logined Role...",user.role)
    const token = jwtSign({ 
        id:user._id,
       role:user.role
    });

    res.cookie("token",token,{
        httpOnly:true,
        secure:false
    });
    return res.status(200).json({
        message:"User login successfully"
    })

  }catch(error){
      console.error(error);
      return res.status(500).json({
        success:false,
        message:error.message || "Internal Server Error"
      })  
    }
}

module.exports={registerHandler,loginHandler};