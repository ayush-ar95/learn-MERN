const express = require("express");
const router = express.Router();
const { handleGenerateNewShortURL, handlerGetAnalytics } = require("../controllers/url");

router.post("/", handleGenerateNewShortURL);
router.get("/analytics/:shortId", handlerGetAnalytics);

module.exports = router;