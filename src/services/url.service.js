const prisma = require("../config/prisma");
const { encodeBase62 } = require("../utils/base62");

async function createShortUrl(originalUrl) {
    const url = await prisma.url.create({
        data: {
            originalUrl,
            shortCode: "",
        },
    });

    const shortCode = encodeBase62(url.id);

    const updatedUrl = await prisma.url.update({
        where: {
            id: url.id,
        },
        data: {
            shortCode,
        },
    });

    return updatedUrl;
}

async function getUrlByShortCode(shortCode) {
    return await prisma.url.findUnique({
        where: {
            shortCode,
        },
    });
}

module.exports = {
    createShortUrl,
    getUrlByShortCode,
};