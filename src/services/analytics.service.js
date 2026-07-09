const prisma = require("../config/prisma");

async function createAnalytics({ shortCode, browser, device }) {
    // Find the URL using the short code
    const url = await prisma.url.findUnique({
        where: {
            shortCode,
        },
    });

    if (!url) {
        return;
    }

    return prisma.analytics.create({
        data: {
            browser,
            device,
            urlId: url.id,
        },
    });
}

module.exports = {
    createAnalytics,
};