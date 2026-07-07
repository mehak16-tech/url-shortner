const prisma = require("../config/prisma");

async function createAnalytics(data) {
    return prisma.analytics.create({
        data,
    });
}

module.exports = {
    createAnalytics,
};