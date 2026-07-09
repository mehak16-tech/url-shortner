const express = require("express");

const router = express.Router();

const { authenticate } = require("../middleware/auth.middleware");

const {
    dashboard,
    analytics,
} = require("../controllers/analytics.controller");

router.get(
    "/dashboard",
    authenticate,
    dashboard
);

router.get(
    "/:id/analytics",
    authenticate,
    analytics
);

module.exports = router;