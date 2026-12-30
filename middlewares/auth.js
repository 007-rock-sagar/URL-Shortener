const { get } = require("mongoose");
const {getUser}=require("../services/auth.js");

//clean code 
function checkForAuthentication(req,res,next){
 
  req.user=null;
     // 1. Check cookie first (used by EJS browser pages)
     let token = req.cookies?.token || req.cookies?.uid;
      // 2. Fallback to Authorization Bearer header (used by Postman / mobile APIs)
  if (!token) {
    const authHeader = req.headers["authorization"];
    if (authHeader && authHeader.startsWith("Bearer ")) {
      token = authHeader.split("Bearer ")[1].trim();
    }
  }

  if (!token) return next();

  const user = getUser(token);
  req.user = user;
  return next();
}

function restrictTo(roles=[]){
    return function(req,res,next){
        if(!req.user)return res.redirect("/login");
        if(!roles.includes(req.user.role))return res.end("Unauthorized");
        return next();
    }
}

/*
// Checks Bearer header first, falls back to uid cookie
function getToken(req){
    const authHeader= req.headers["authorization"];
    if(authHeader && authHeader.startsWith("Bearer ")){
        return authHeader.split("Bearer")[1];
    }
    return req.cookies?.uid;
}

async function restrictTologgedinUseronly(req,res,next){
 //const userUid=req.cookies.uid;//now we wll pass tokens as headers
 const token = getToken(req);
 //const userUid=req.headers["authorization"];
 if(!token)return res.redirect("/login");
 //get token fronm header
 const user=getUser(token);

 if(!user)return res.redirect("/login");
 req.user=user;
 next();
}

async function checkauth(req,res,next){
 //const userUid=req.cookies?.uid;
 //console.log(req.headers);
const token=getToken(req);
 const user=getUser(token);

 req.user=user;
 next();
}

module.exports={checkauth,restrictTologgedinUseronly};
*/
module.exports = {
  checkForAuthentication,
  restrictTo,
};