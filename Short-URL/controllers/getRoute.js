const URL = require("../models/url");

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

    if (!url.startsWith("http://") || !url.startsWith("https://")) {
        url = "http://" + url;
    }

    return res.redirect(url);
}

module.exports = {
    handleGetURLById,
}