const express = require("express");
const router = express.Router();
const { handleGenerateNewShortURL, handlerGetAnalytics, handleGetURLById } = require("../controllers/url");

router.post("/", handleGenerateNewShortURL);
router.get("/:id", handleGetURLById);
router.get("/analytics/:shortId", handlerGetAnalytics);

module.exports = router;