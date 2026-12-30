//generally the router for frontend is written in staticRouter.js

const express=require('express')

//import handlegen....
const {handlestaticRouter,handletestviewejs,handleAdminUrls}=require("../controllers/url.js");
const {handlesignupviews,handleloginviews}=require("../controllers/authusers.js")
const {restrictTo,checkForAuthentication}=require("../middlewares/auth.js")
const router=express.Router();

router.get("/test",handletestviewejs);

//admin
router.get("/admin/urls",restrictTo(['ADMIN']),handleAdminUrls);
router.get("/",restrictTo(['NORMAL',"ADMIN"]),handlestaticRouter);

router.get("/signup",handlesignupviews);
router.get("/login",handleloginviews)
module.exports=router;