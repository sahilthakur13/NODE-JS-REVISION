const express=  require('express');
const router = express.Router();
const musicController= require("../controllers/music.controller");
const multer = require('multer');
const isAuthenticated =require("../middleware/auth.middleware");
const roleHandler = require("../middleware/role.middleware");

const uploads = multer({
    storage:multer.memoryStorage()
})

router.post("/upload",uploads.single("music"),isAuthenticated,roleHandler("artist"),musicController.createMusic);

router.post("/album",isAuthenticated,roleHandler("artist"),musicController.createAlbum);

router.get("/albumMusic",isAuthenticated,musicController.getAllAlbumMusic);

module.exports=router;