const { get } = require("mongoose");
const {getUser}=require("../services/auth.js");
async function restrictTologgedinUseronly(req,res,next){
 const userUid=req.cookies.uid;
 
 if(!userUid)return res.redirect("/login");
 const user=getUser(userUid);

 if(!user)return res.redirect("/login");
 req.user=user;
 next();
}

async function checkauth(req,res,next){
 const userUid=req.cookies?.uid;
 
 const user=getUser(userUid);

 req.user=user;
 next();
}

module.exports={checkauth,restrictTologgedinUseronly};