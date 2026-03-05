const rateLimit = require("express-rate-limit");

// Strict limit for YouTube-proxied endpoints to protect your quota
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: "Too many requests. Please slow down." },
});

module.exports = { apiLimiter };
