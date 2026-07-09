const express = require("express");
const cors = require("cors");
const urlRoutes = require("./routes/url.routes");
const { redirectUrl } = require("./controllers/url.controller");
const authRoutes = require("./routes/auth.routes");
const analyticsRoutes = require("./routes/analytics.routes");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/analytics", analyticsRoutes);
app.get("/health", (req, res) => {
    res.json({
        message: "Server running",
    });
});

app.use("/api/url", urlRoutes);

const { authenticate } = require("./middleware/auth.middleware");

app.get("/api/protected", authenticate, (req, res) => {
    res.json({
        message: "Protected route accessed",
        user: req.user,
    });
});
app.get("/:shortCode", redirectUrl);

module.exports = app;