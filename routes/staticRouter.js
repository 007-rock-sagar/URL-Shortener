//generally the router for frontend is written in staticRouter.js

const express=require('express')

//import handlegen....
const {handlestaticRouter,handletestviewejs}=require("../controllers/url.js");

const router=express.Router();

router.get("/test",handletestviewejs);


router.get("/",handlestaticRouter);
module.exports=router;