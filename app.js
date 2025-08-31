const express =  require ('express')
const userRouter = require('./routes/user.routes.js')
const indexRouter = require('./routes/index.routes.js')
const dotenv = require('dotenv')
dotenv.config();
const connectToDB = require("./config/db")
connectToDB();
const cookieParser = require("cookie-parser")


const app = express() ;

app.set('view engine','ejs')

app.use(express.json());
app.use(cookieParser())
app.use(express.urlencoded({extended:true}))
// app.use('/hi',(req,res,next)=>{
//     res.send("Hello from the other side")
//     next();
// })
app.use('/api',indexRouter);
app.use('/user',userRouter);



app.listen(3000,()=>{
    console.log('Server is running on port 3000');
    
});