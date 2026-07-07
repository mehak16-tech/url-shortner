const express = require("express");
const rateLimiter = require("../middleware/rateLimiter");

const {
    shortenUrl,
} = require("../controllers/url.controller");

const router = express.Router();

router.post(
    "/shorten",
    rateLimiter(20, 60),
    shortenUrl
);
module.exports = router;