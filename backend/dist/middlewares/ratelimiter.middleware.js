import rateLimit from 'express-rate-limit';
const rateLimter = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 hour
    max: 20,
    standardHeaders: true,
    legacyHeaders: false,
    message: { message: 'Too many requests, please try again later.' },
});
export default rateLimter;
//# sourceMappingURL=ratelimiter.middleware.js.map