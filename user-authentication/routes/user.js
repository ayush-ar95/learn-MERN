const express = require("express");
const { handleUserSignup, } = require("../controllers/user");

const router = express.Routerouter();

router.post("/", handleUserSignup);

module.exports = router;