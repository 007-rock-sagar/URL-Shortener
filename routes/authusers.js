const express=require('express');

const {handleUserSignup,handleUserLogin}=require("../controllers/authusers.js")

const router=express.Router();
router.post('/',handleUserSignup);
router.post('/login',handleUserLogin);
module.exports=router;