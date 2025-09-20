const express = require("express");
const userRouter = express.Router();
const {
  register,
  login,
  verifyEmail,
  resendOtp,
} = require("./user.controllers");

// const { loginLimiter, otpLimiter } = require("./user.middleware");

const {
  loginLimiter,
  otpLimiter,
} = require("../../middlewares/limiter.middleware");

// User Routes

userRouter.post("/register", register);
userRouter.post("/verifyMail", verifyEmail);
userRouter.post("/resend-otp", otpLimiter, resendOtp);
userRouter.post("/login", loginLimiter, login);

module.exports = userRouter;
