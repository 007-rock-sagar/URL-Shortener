const express=require('express')
const URL = require("./models/url");

const cookieparser=require('cookie-parser')

//path 
const path=require('path')
//const { connect } = require("node:http2");
const {connectToMongoose} =require("./connect.js")
const app=express();
//import route
const urlRoute=require("./routes/url.js");
//import staticrouter
const staticRoute=require("./routes/staticRouter.js");
const { stat } = require('fs');


//import autheticationuser router
const userRoute=require("./routes/authusers.js");

const {}=require("./middlewares/auth.js");

const { urlencoded } = require('body-parser');
const {
  checkForAuthentication,restrictTo,} = require('./middlewares/auth.js');
const PORT=8001;

connectToMongoose('mongodb://127.0.0.1:27017/short-url') .then(() => console.log('MongoDB connected'));
//ejs
app.set("view engine","ejs")
app.set("views",path.resolve("./views"));


app.use(express.json());
app.use(express.urlencoded({ extended:false}))
app.use(cookieparser());
app.use(checkForAuthentication);
app.use("/url",restrictTo(["NORMAL","ADMIN"]),urlRoute);
// because / is the standard convention for frontend web pages (like the homepage /, /login, and /signup), whereas /url groups your backend API actions (POST /url).
app.use('/',staticRoute);

app.use('/user',userRoute);

app.listen(PORT,()=>console.log(`Server started at PORT: ${PORT}`))

