const shortid = require("shortid");
const URL = require("../models/url");


async function handleGenerateNewShortURL(req, res) {
    const body = req.body;
    if (!body.url) return res.status(400).json({ error: "url is required" });
    const shortID = shortid();

    await URL.create({
        shortId: shortID,
        redirectURL: body.url,
        visitHistory: [],
    });

    // after creating the url we are rendering back to the home page with the shortID.
    return res.render("home", {
        id: shortID,
    });

    // here we were sending json.
    // return res.status(201).json({ id: shortID });
}

async function handlerGetAnalytics(req, res) {
    const shortId = req.params.shortId;
    const result = await URL.findOne({ shortId });
    return res.status(200).json({
        totalClicks: result.visitHistory.length,
        analytics: result.visitHistory,
    });
}

module.exports = {
    handleGenerateNewShortURL,
    handlerGetAnalytics,
};