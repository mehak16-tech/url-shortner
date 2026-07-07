const { redisClient } = require("../config/redis");
const rateLimiter = (maxRequests, windowSeconds) => {
    return async (req, res, next) => {

        const clientIp = req.ip;
        const redisKey = `rate_limit:${clientIp}`;

        const requestCount = await redisClient.incr(redisKey);

        if (requestCount === 1) {
            await redisClient.expire(redisKey, windowSeconds);
        }

        if (requestCount > maxRequests) {
            return res.status(429).json({
                success: false,
                message: "Too many requests. Please try again later.",
            });
        }

        next();
    };
};

module.exports = rateLimiter;