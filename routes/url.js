const express=require('express')

//import handlegen....
const {handleGenerateNewShortURL,handlegetshortURL,handlegetnoofclicks}=require("../controllers/url.js");

const router=express.Router();

router.post('/',handleGenerateNewShortURL);
router.get("/:shortId",handlegetshortURL);
router.get("/analytics/:shortId",handlegetnoofclicks);
module.exports=router;