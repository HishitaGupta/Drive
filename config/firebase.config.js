require('dotenv').config();

const Firebase = require("firebase-admin")
// console.log(process.env.FIREBASE_KEY)
const serviceAccount = JSON.parse(process.env.FIREBASE_KEY);

const firebase = Firebase.initializeApp({
    credential:Firebase.credential.cert(serviceAccount),
    storageBucket:process.env.FIREBASE_BUCKET
})

module.exports =  Firebase;
