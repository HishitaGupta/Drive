const Firebase = require("firebase-admin")
const serviceAccount = require ("../backend-drive-project-firebase-adminsdk-bxpsu-98fd3c2ada.json")

const firebase = Firebase.initializeApp({
    credential:Firebase.credential.cert(serviceAccount),
    storageBucket:"backend-drive-project.appspot.com"
})

module.exports =  Firebase;
