const UAParser = require("ua-parser-js");
const validator = require("validator");

const { redisClient } = require("../config/redis");

const {
    createShortUrl,
    getUrlByShortCode,
    incrementClicks,
    getUserUrls,
    deleteUserUrl,
} = require("../services/url.service");

const {
    createAnalytics,
} = require("../services/analytics.service");


// CREATE SHORT URL
// CREATE SHORT URL
async function shortenUrl(req, res) {
    try {
        const { originalUrl, customAlias } = req.body;

        // CHECK IF URL EXISTS
        if (!originalUrl) {
            return res.status(400).json({
                error: "Original URL is required",
            });
        }

        // VALIDATE URL
        if (
            !validator.isURL(originalUrl, {
                protocols: ["http", "https"],
                require_protocol: true,
            })
        ) {
            return res.status(400).json({
                error: "Only valid HTTP/HTTPS URLs are allowed",
            });
        }

        // VALIDATE CUSTOM ALIAS
        if (
            customAlias &&
            !/^[a-zA-Z0-9_-]{3,30}$/.test(customAlias)
        ) {
            return res.status(400).json({
                error: "Custom alias must be 3-30 characters and contain only letters, numbers, hyphens (-), or underscores (_).",
            });
        }

        // CREATE SHORT URL
        const userId = req.user.id;

        const url = await createShortUrl(
            originalUrl,
            userId,
            customAlias
        );

        return res.status(201).json({
            shortUrl: `${process.env.BASE_URL}/${url.shortCode}`,
        });
    } catch (error) {
        console.error(error);

        if (error.message === "Alias already exists") {
            return res.status(409).json({
                error: error.message,
            });
        }

        return res.status(500).json({
            error: "Internal server error",
        });
    }
}

async function myUrls(req, res) {
    try {
        const userId = req.user.id;

        const urls = await getUserUrls(userId);

        return res.status(200).json(urls);
    } catch (error) {
        console.error(error);

        return res.status(500).json({
            error: "Internal server error",
        });
    }
}


async function deleteUrl(req, res) {
    try {
        const { id } = req.params;
        const userId = req.user.id;

        await deleteUserUrl(id, userId);

        return res.status(200).json({
            message: "URL deleted successfully",
        });
    } catch (error) {
        return res.status(404).json({
            message: error.message,
        });
    }
}
// REDIRECT URL + REDIS CACHE + ANALYTICS
async function redirectUrl(req, res) {
    try {
        const { shortCode } = req.params;

        // PARSE USER AGENT
        const parser = new UAParser(req.headers["user-agent"]);

        const browser = parser.getBrowser().name || "Unknown";

        const device =
            parser.getDevice().type || "Desktop";

        // CHECK REDIS CACHE
        const cachedUrl = await redisClient.get(`url:${shortCode}`);

        // CACHE HIT
        if (cachedUrl) {
            console.log("Cache HIT");

            // INCREMENT CLICKS
            await incrementClicks(shortCode);

            // SAVE ANALYTICS
            await createAnalytics({
                shortCode,
                browser,
                device,
            });

            return res.redirect(cachedUrl);
        }

        console.log("Cache MISS");

        // FETCH FROM DATABASE
        const url = await getUrlByShortCode(shortCode);

        // URL NOT FOUND
        if (!url) {
            return res.status(404).json({
                error: "URL not found",
            });
        }

        // SAVE URL IN REDIS CACHE
        await redisClient.set(`url:${shortCode}`, url.originalUrl, {
            EX: 3600,
        });

        // INCREMENT CLICKS
        await incrementClicks(shortCode);

        // SAVE ANALYTICS
        await createAnalytics({
            shortCode,
            browser,
            device,
        });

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
    myUrls,
    redirectUrl,
    deleteUrl,
};