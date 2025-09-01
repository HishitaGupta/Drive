require('dotenv').config();

const { credential } = require('firebase-admin');
const multer = require('multer');
const firebaseStorage = require('multer-firebase-storage');
const firebase = require("../config/firebase.config")
// console.log(process.env.FIREBASE_KEY)
const serviceAccount = JSON.parse(process.env.FIREBASE_KEY);



const storage = firebaseStorage({
    credentials:firebase.credential.cert(serviceAccount),
    bucketName: process.env.FIREBASE_BUCKET,
    unique:true,
})

const upload = multer({
    storage:storage,


})

module.exports = upload;