const { set } = require("mongoose");
const secret="Piyush$123";
//const sessionIdtoUserMap=new Map();//we no longer need this as we will use jwt tokens indstead of cookies

const jwt=require('jsonwebtoken');

function setUser(user){
    const payload={
        id:user._id,
        email:user.email,
        role:user.role,
    }
    return jwt.sign(payload,secret);
}
//for verification

function getUser(token){
    
    try {
         return jwt.verify(token,secret);
    } catch (error) {
        return null;
    }

  
   
}

module.exports={setUser,getUser};