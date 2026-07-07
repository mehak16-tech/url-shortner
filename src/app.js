const express = require("express");
const cors = require("cors");
const urlRoutes = require("./routes/url.routes");
const { redirectUrl } = require("./controllers/url.controller");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
    res.json({
        message: "Server running",
    });
});

app.use("/api/url", urlRoutes);
app.get("/:shortCode", redirectUrl);

module.exports = app;