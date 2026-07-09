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

async function getDashboardStats(userId) {
    const totalUrls = await prisma.url.count({
        where: {
            userId,
        },
    });

    const clickResult = await prisma.url.aggregate({
        where: {
            userId,
        },
        _sum: {
            clicks: true,
        },
    });

    return {
        totalUrls,
        totalClicks: clickResult._sum.clicks || 0,
    };
}

async function getUrlAnalytics(urlId, userId) {

    const url = await prisma.url.findFirst({
        where: {
            id: Number(urlId),
            userId,
        },
        include: {
            analytics: true,
        },
    });

    if (!url) {
        throw new Error("URL not found");
    }

    const browserStats = {};
    const deviceStats = {};

    url.analytics.forEach((entry) => {
        const browser = entry.browser || "Unknown";
        const device = entry.device || "Unknown";

        browserStats[browser] = (browserStats[browser] || 0) + 1;
        deviceStats[device] = (deviceStats[device] || 0) + 1;
    });

    return {
        id: url.id,
        originalUrl: url.originalUrl,
        shortCode: url.shortCode,
        clicks: url.clicks,
        createdAt: url.createdAt,
        browserStats,
        deviceStats,
    };
}

module.exports = {
    createAnalytics,
     getDashboardStats,
    getUrlAnalytics,
};