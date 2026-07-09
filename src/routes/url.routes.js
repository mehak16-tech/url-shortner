const express = require("express");

const rateLimiter = require("../middleware/rateLimiter");
const { authenticate } = require("../middleware/auth.middleware");

const {
    shortenUrl,
    myUrls,
     deleteUrl
} = require("../controllers/url.controller");

const router = express.Router();

router.post(
    "/shorten",
    authenticate,
    rateLimiter(20, 60),
    shortenUrl
);

router.get(
    "/my-urls",
    authenticate,
    myUrls
);

router.delete(
    "/:id",
    authenticate,
    deleteUrl
);

module.exports = router;