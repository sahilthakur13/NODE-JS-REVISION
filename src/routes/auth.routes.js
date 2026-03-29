const express=  require('express');
const router = express.Router();

const authRouter = require("../controllers/auth.controller");

router.post("/register",authRouter.registerHandler);
router.post("/login",authRouter.loginHandler);

module.exports=router;