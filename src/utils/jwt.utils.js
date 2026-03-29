const jwt = require("jsonwebtoken");


function jwtSign(playload){
      const token = jwt.sign(playload
        ,process.env.JWT_SECRET_KEY,{
            expiresIn: "7d"
        })

        return token;
}

function jwtVerify(token){
    try {
        return jwt.verify(token, process.env.JWT_SECRET_KEY);
    } catch (error) {
        return null; 
    }
}

module.exports={jwtSign,jwtVerify}