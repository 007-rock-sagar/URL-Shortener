const shortid = require("shortid"); // or: const { nanoid } = require("nanoid");
const URL = require("../models/url");
const path=require('path');
const { all } = require("../routes/url");
async function handleGenerateNewShortURL(req, res) {
  const body = req.body;
  if (!body.url) {
    return res.status(400).json({ error: "url is required" });
  }

  const shortID = shortid(); // or: nanoid(8)

  await URL.create({
    shortId: shortID, // Must match `shortId` in models/url.js!
    redirectURL: body.url,
    visitHistory: [],
    createdBy:req.user._id,
  });
 //for html page
 return res.render('home',{id:shortID})
/* //we omit this json return
 // return res.json({ id: shortID });
 */
}

async function handlegetshortURL(req,res){
    const shortId = req.params.shortId;
  if (!shortId) {
    return res.status(400).json({ error: "shortId is required" });
  }

  const entry = await URL.findOneAndUpdate(
    { shortId },
    {
      $push: {
        visitHistory: { timestamp: Date.now() },
      },
    }
  );

  if (!entry) {
    return res.status(404).json({ error: "Short URL not found" });
  }
    res.redirect(entry.redirectURL);
    
};

//3.
async function handlegetnoofclicks(req,res){
    const shortId = req.params.shortId;
  if (!shortId) {
    return res.status(400).json({ error: "shortId is required" });
  }
  const field=await URL.findOne({shortId});
  if (!field) {
    return res.status(404).json({ error: "Short URL not found" });
  }

  return res.json({
    no_of_clicks: field.visitHistory.length,
    analytics: field.visitHistory,
  });
}

//views ejs 
async function handletestviewejs(req,res){
   
    
   // const allurls=req.params.shortId;
    const allurls=await URL.find({});
    return res.render('hometest',{urls:allurls});
}
//static router 
async function handlestaticRouter (req,res){
   // if(!req.user)return res.redirect('/login');
    const allurls=await URL.find({createdBy:req.user._id});
    return res.render('home',{urls:allurls});
}

async function handleAdminUrls(req,res){
 const allurls=await URL.find({});
 return res.render("home",{urls:allurls,})
}
module.exports = {
  handleGenerateNewShortURL,
  handlegetshortURL,
  handlegetnoofclicks,
  handletestviewejs,
  handlestaticRouter,
  handleAdminUrls,
};
