const express = require('express')
const router = express.Router();
const { body, validationResult } = require('express-validator')
const userModel = require("../models/user.models")
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken')



router.get('/test', (req, res) => {
    res.send("User test route")
})

router.get('/register', (req, res) => {
    res.render("register")
})

router.post('/register',
    body('email').trim().isEmail(),
    body('username').trim().isLength({ min: 3 }),
    body("password").trim().isLength({ min: 5 }),
    async (req, res) => {

        const errors = validationResult(req);
        console.log(errors);



        console.log(req.body);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                errors: errors.array(),
                message: "Invalid data "
            })
        }

        const { email, username, password } = req.body;

        const hashPassword = await bcrypt.hash(password, 10)

        const user = await userModel.create({
            email,
            username,
            password: hashPassword,
        })

         const token = jwt.sign({
            userId:user._id,
            email:user.email,
            username: user.username,
        },process.env.JWT_SECRET)

        res.cookie('token',token)
        // localStorage.setItem('token', token);

        // res.json(newUser)
        res.redirect('/api/home');

    })

router.get('/login', (req, res) => {
    res.render('login');
})

router.post('/login',

    body('username').trim().isLength({ min: 3 }),
    body("password").trim().isLength({ min: 5 }),

    async (req, res) => {

        const errors = validationResult(req);


        if (!errors.isEmpty()) {
            return res.status(400).json({
                errors: errors.array(),
                message: "Invalid data "
            })
        }

        const { username, password } = req.body;

        const user = await userModel.findOne({
            username: username
        })

        if (!user) {
            return res.status(400).json({
                message: "Username Or Password Is Incorrect"
            })
        }

        const isMatch = await bcrypt.compare(password, user.password)

        if (!isMatch) {
            return res.status(400).json({
                message: "Username Or Password Is Incorrect"
            })

        }

       
        
        res.redirect('/api/home');
        
    })




module.exports = router; 
