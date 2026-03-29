const musicModel = require("../models/music.model");
const ablumnModel = require("../models/album.music");
const fileStorage= require("../service/storage.service")

async function createMusic(req,res){

       try {
        const {title}=req.body;

        const result = await fileStorage(req.file.buffer.toString('base64'));
        if(!result || !result.url){
            throw new Error("Music is not uploaded")
        }

        console.log(result);

        const music = await musicModel.create({
            title,
            url:result.url,
            artist:req.user.id
        })

        res.status(200).json({
            message:"music is created successfully",
            music:{
                id:music._id,
                title:music.title,
                url:music.url,
                artist:music.artist
            }
        })
       } catch (error) {
        return res.status(400).json({
            message:error.message,
            success:false
        })
       }
}

async function createAlbum(req,res){
    try{
        const {title,musicsIds} = req.body;
        if(!title || !musicsIds){
             throw new Error("All fields are mandatory");
        }

        const album = await ablumnModel.create({
                title,
                musics:musicsIds,
                artist:req.user.id
        })

        return res.status(201).json({
            message:"Album is created",
            album,
            success:true
        })

        } catch (error) {
        return res.status(400).json({
            message:error.message,
            success:false
        })
       }

}


async function getAllAlbumMusic(req,res){
    try{
    const albumData = await ablumnModel.find().populate("musics","title url");
    return res.status(200).json({
        albumData
    })

        } catch (error) {
        return res.status(400).json({
            message:error.message,
            success:false
        })
       }
}

module.exports={createMusic,createAlbum,getAllAlbumMusic};