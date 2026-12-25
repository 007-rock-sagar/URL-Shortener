const shortid = require("shortid"); // or: const { nanoid } = require("nanoid");
const URL = require("../models/url");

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
  });

  return res.json({ id: shortID });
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

module.exports = {
  handleGenerateNewShortURL,
  handlegetshortURL,
  handlegetnoofclicks,
};
