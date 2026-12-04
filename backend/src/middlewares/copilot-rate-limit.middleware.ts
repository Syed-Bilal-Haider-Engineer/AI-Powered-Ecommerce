import rateLimit from 'express-rate-limit';

const copilotRateLimit = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many shopping assistant requests. Please try again shortly.' },
});

export default copilotRateLimit;
