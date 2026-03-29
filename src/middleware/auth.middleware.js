const { jwtVerify } = require("../utils/jwt.utils");

const isAuthenticated = (req, res, next) => {
    try {
        const token = req.cookies.token;

        if (!token) {
            return res.status(401).json({
                message: "No token provided"
            });
        }

        const decoded = jwtVerify(token)        
       
        if (!decoded) {
            return res.status(401).json({
                message: "Invalid token"
            });
        }
       
        req.user = decoded; 

        next();
    } catch (error) {
        return res.status(401).json({
            message: "Authentication failed"
        });
    }
};

module.exports =isAuthenticated;