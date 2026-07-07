const prisma = require("../config/prisma");
const { encodeBase62 } = require("../utils/base62");


async function createShortUrl(originalUrl) {

    const existingUrl = await prisma.url.findFirst({
        where: {
            originalUrl,
        },
    });

    if (existingUrl) {
        return existingUrl;
    }
    let shortCode;
    let isUnique = false;
    let attempts = 0;

    while (!isUnique && attempts < 10) {
        const uniqueSeed = (Date.now() - 1700000000000) * 1000 + Math.floor(Math.random() * 1000);
        shortCode = encodeBase62(uniqueSeed);

        const existing = await prisma.url.findUnique({
            where: { shortCode },
        });

        if (!existing) {
            isUnique = true;
        } else {
            attempts++;
        }
    }

    if (!isUnique) {
        throw new Error("Failed to generate a unique short code after 10 attempts");
    }

    const url = await prisma.url.create({
        data: {
            originalUrl,
            shortCode,
        },
    });

    return url;
}

async function getUrlByShortCode(shortCode) {
    return await prisma.url.findUnique({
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

module.exports = {
    createShortUrl,
    getUrlByShortCode,
    incrementClicks,
};