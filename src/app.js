const express = require('express')
const app = express();
const authRoute=require('./routes/auth.route')
const cookieParser = require('cookie-parser')
const postRoute=require('./routes/post.route')
const cors = require('cors');
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
}));
app.use(cookieParser()); 

app.use(express.json())
app.use(cookieParser())
app.use('/auth',authRoute)
app.use('/post',postRoute)


module.exports=app;