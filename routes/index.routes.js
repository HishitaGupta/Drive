const express = require('express')
const indexRouter = express.Router();
const upload = require("../config/multer.config")
const fileModel = require("../models/files.models")
const authMiddleware = require("../middleware/authe")
const firebase =require("../config/firebase.config")


indexRouter.get('/home',authMiddleware,async(req,res)=>{

    const userFiles = await fileModel.find({
        user:req.user.userId
    })
    
    console.log(userFiles)

    res.render('home',{
        files:userFiles
    })

})

indexRouter.get('/upload',(req,res)=>{    
    res.send("Index test route")
})

indexRouter.post('/upload',authMiddleware,upload.single('file'),async(req,res)=>{
    const newFile = await fileModel.create({
        path:req.file.path,
        originalName:req.file.originalname,
        user:req.user.userId,
    })

    res.json(newFile)
})


indexRouter.get('/download/:path',authMiddleware,async(req,res)=>{
    
    const loggedInUserId = req.user.userId;
    const path = req.params.path;

    const file = await fileModel.findOne({
        user:loggedInUserId,
        path:path,
    })

    if(!file){
        return res.status(401).json({
            message:"Unauthorized"
        })
    }

    const signedUrl = await firebase.storage().bucket().file(path).getSignedUrl({
        action:'read',
        expires: Date.now() + 1000 * 60 * 60
    })

    res.redirect(signedUrl[0])
})





module.exports = indexRouter;