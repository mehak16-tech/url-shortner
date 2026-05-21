const validator = require("validator");

const {
    createShortUrl,
    getUrlByShortCode,
} = require("../services/url.service");

async function shortenUrl(req, res) {
    try {
        const { originalUrl } = req.body;

        // Check if URL exists
        if (!originalUrl) {
            return res.status(400).json({
                error: "Original URL is required",
            });
        }

        // Validate URL format
        if (!validator.isURL(originalUrl)) {
            return res.status(400).json({
                error: "Invalid URL",
            });
        }

        // Create short URL
        const url = await createShortUrl(originalUrl);

        return res.status(201).json({
            shortUrl: `http://localhost:3000/${url.shortCode}`,
        });
    } catch (error) {
        console.error(error);

        return res.status(500).json({
            error: "Internal server error",
        });
    }
}

async function redirectUrl(req, res) {
    try {
        const { shortCode } = req.params;

        const url = await getUrlByShortCode(shortCode);

        if (!url) {
            return res.status(404).json({
                error: "URL not found",
            });
        }

        return res.redirect(url.originalUrl);
    } catch (error) {
        console.error(error);

        return res.status(500).json({
            error: "Internal server error",
        });
    }
}

module.exports = {
    shortenUrl,
    redirectUrl,
};