const express=require('express')

//const { connect } = require("node:http2");
const {connectToMongoose} =require("./connect.js")
const app=express();
//import route
const urlRoute=require("./routes/url.js");
const PORT=8001;

connectToMongoose('mongodb://127.0.0.1:27017/short-url') .then(() => console.log('MongoDB connected'));

app.use(express.json());
app.use("/url",urlRoute);

app.listen(PORT,()=>console.log(`Server started at PORT: ${PORT}`))

