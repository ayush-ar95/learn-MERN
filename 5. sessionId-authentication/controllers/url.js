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
        createdBy: req.user._id,
    });

    const allurls = await URL.find({});

    // after creating the url we are rendering back to the home page with the shortID.
    return res.render("home", {
        id: shortID,
        urls: allurls,
    });

    // here we were sending json.
    // return res.status(201).json({ id: shortID });
}

async function handleGetURLById(req, res) {
    const shortId = req.params.id;
    const entry = await URL.findOneAndUpdate(
        {
            shortId
        },
        {
            $push: {
                visitHistory: {
                    timestamp: Date.now(),
                }
            }
        });

    if (!entry) {
        return res.status(404).json({ error: " Short URL not found" });
    }

    let url = entry.redirectURL;

    if (!url.startsWith("http://") && !url.startsWith("https://")) {
        url = "http://" + url;
    }

    return res.redirect(url);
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
    handleGetURLById,
};