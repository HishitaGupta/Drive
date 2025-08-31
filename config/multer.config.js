const { credential } = require('firebase-admin');
const multer = require('multer');
const firebaseStorage = require('multer-firebase-storage');
const firebase = require("../config/firebase.config")
const serviceAccount = require ("../backend-drive-project-firebase-adminsdk-bxpsu-98fd3c2ada.json")

const storage = firebaseStorage({
    credentials:firebase.credential.cert(serviceAccount),
    bucketName:"backend-drive-project.appspot.com",
    unique:true,
})

const upload = multer({
    storage:storage,


})

module.exports = upload;