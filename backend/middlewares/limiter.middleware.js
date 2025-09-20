const rateLimit = require("express-rate-limit");

// Global Preventions

const globalLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 200,
  message: {
    status: 429,
    message: "Too many requests from this IP,! try again later",
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// For Login Preventions

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: {
    status: 429,
    message: "To many attempts ! try again  later",
  },
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: true,
});

// For Create URL Preventions

// Free tiers

const UrlFreeLimiters = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: {
    status: 429,
    message: "Free quota exceeded. Please login and upgrade for more.",
  },
  KeyGenerator: (req) => {
    return req.ip;
  },
});

// Premium Tier
const UrlPremiumLimiters = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 50,
  message: {
    status: 429,
    message: "Too many link generation |Exceed Premium tier limits ",
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Otp Limiters ✅

const otpLimiter = rateLimit({
  windowMs: 2 * 60 * 1000,
  max: 3,
  message: {
    status: 429,
    message: "To many Otp request,please try again 2 minutes",
  },
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: true,
});

module.exports = {
  globalLimiter,
  loginLimiter,
  UrlPremiumLimiters,
  UrlFreeLimiters,
  otpLimiter,
};
