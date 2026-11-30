const express = require("express");
const { handleGetURLById } = require("../controllers/getRoute");

const router = express.Router();

router.get("/:id", handleGetURLById);

module.exports = router;
