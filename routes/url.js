const express=require('express')

//import handlegen....
const {handleGenerateNewShortURL,handlegetshortURL,handlegetnoofclicks,handletestviewejs}=require("../controllers/url.js");

const router=express.Router();

router.post('/',handleGenerateNewShortURL);
// Specific paths MUST come before /:shortId
router.get("/test", handletestviewejs);
router.get("/analytics/:shortId", handlegetnoofclicks);

// Dynamic wildcard route goes last
router.get("/:shortId", handlegetshortURL);
module.exports=router;