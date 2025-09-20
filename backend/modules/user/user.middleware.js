// const rateLimit = require("express-rate-limit");

// const loginLimiter = rateLimit({
//   windowMs: 15 * 60 * 1000,
//   max: 10,
//   message: {
//     status: 429,
//     message: "To many attempts ! try again  later",
//   },
//   standardHeaders: true,
//   legacyHeaders: false,
//   skipSuccessfulRequests: true,
// });

// const otpLimiter = rateLimit({
//   windowMs: 2 * 60 * 1000,
//   max: 3,
//   message: {
//     status: 429,
//     message: "To many Otp request,please try again 2 minutes",
//   },
//   standardHeaders: true,
//   legacyHeaders: false,
//   skipSuccessfulRequests: true,
// });
// module.exports = { loginLimiter, otpLimiter };
