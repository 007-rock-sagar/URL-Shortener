//generally the router for frontend is written in staticRouter.js

const express=require('express')

//import handlegen....
const {handlestaticRouter,handletestviewejs}=require("../controllers/url.js");
const {handlesignupviews,handleloginviews}=require("../controllers/authusers.js")

const router=express.Router();

router.get("/test",handletestviewejs);


router.get("/",handlestaticRouter);

router.get("/signup",handlesignupviews);
router.get("/login",handleloginviews)
module.exports=router;