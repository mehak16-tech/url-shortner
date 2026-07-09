const prisma = require("../config/prisma");
const { encodeBase62 } = require("../utils/base62");

async function createShortUrl(originalUrl, userId, customAlias) {

    // Check if this user already shortened this URL
    const existingUrl = await prisma.url.findFirst({
        where: {
            originalUrl,
            userId,
        },
    });

    if (existingUrl) {
        return existingUrl;
    }

    // If user provided a custom alias
    if (customAlias) {

        // Check if alias already exists
        const existingAlias = await prisma.url.findUnique({
            where: {
                shortCode: customAlias,
            },
        });

        if (existingAlias) {
            throw new Error("Alias already exists");
        }

        // Save URL with custom alias
        const newUrl = await prisma.url.create({
            data: {
                originalUrl,
                shortCode: customAlias,
                userId,
            },
        });

        return newUrl;
    }

    // Create URL with temporary shortCode
    const newUrl = await prisma.url.create({
        data: {
            originalUrl,
            shortCode: "",
            userId,
        },
    });

    // Generate Base62 short code
    const shortCode = encodeBase62(newUrl.id);

    // Update short code
    const updatedUrl = await prisma.url.update({
        where: {
            id: newUrl.id,
        },
        data: {
            shortCode,
        },
    });

    return updatedUrl;
}
async function getUrlByShortCode(shortCode) {
    return prisma.url.findUnique({
        where: {
            shortCode,
        },
    });
}

async function incrementClicks(shortCode) {
    return prisma.url.update({
        where: {
            shortCode,
        },
        data: {
            clicks: {
                increment: 1,
            },
        },
    });
}

async function getUserUrls(userId) {
    return prisma.url.findMany({
        where: {
            userId,
        },
        orderBy: {
            createdAt: "desc",
        },
        select: {
            id: true,
            originalUrl: true,
            shortCode: true,
            clicks: true,
            createdAt: true,
        },
    });
}


async function deleteUserUrl(urlId, userId) {
    const url = await prisma.url.findFirst({
        where: {
            id: Number(urlId),
            userId,
        },
    });

    if (!url) {
        throw new Error("URL not found or unauthorized");
    }

    await prisma.url.delete({
        where: {
            id: Number(urlId),
        },
    });
}
module.exports = {
    createShortUrl,
    getUrlByShortCode,
    incrementClicks,
    getUserUrls,
    deleteUserUrl
};