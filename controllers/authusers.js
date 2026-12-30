const {v4:uuidv4}=require('uuid');

const User = require("../models/users.js");
const {setUser}=require("../services/auth.js");

const path=require('path');
const { clear } = require('console');

async function handleUserSignup(req, res) {
  const { name, email, password } = req.body;
  try {
    await User.create({
      name,
      email,
      password,
    });
    return res.redirect("/");
  } catch (err) {
    if (err.code === 11000) {
      return res.render("signup", { error: "Email already registered. Please log in." });
    }
    return res.status(500).send("Something went wrong during signup.");
  }
}

async function handleUserLogin(req,res){
const {email,password}=req.body;
const user=await User.findOne({
    email,
    password,
})
if(!user){
   // return res.render("login").json("Invalid email or Password");
     return res.render("login",{error:"Invalid email or password"})
}
    //const sessionId=uuidv4();//we will use now tolkens jwt
    const token=setUser(user);
  res.cookie("uid",token,);//wwe will make response now
 if (req.is("application/json")) return res.json({ token });
    return res.redirect("/");

}


async function handlesignupviews(req,res){
    return res.render("signup")
}
async function handleloginviews(req,res){
    return res.render("login")
}
module.exports={handleUserSignup,handleUserLogin,handlesignupviews,handleloginviews};