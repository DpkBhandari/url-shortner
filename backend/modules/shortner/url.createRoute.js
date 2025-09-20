const express = require("express");
const urlCreateRoute = express.Router();

// Middlewares

const {
  optionalAuth,
  protect,
} = require("../../middlewares/authMiddleware.js");
const restrictedAliasesMiddleware = require("./resticted.alias.js");
const accountQuota = require("../../middlewares/account.middleware.js");

// Rate-Limiters
const {
  UrlFreeLimiters,
  UrlPremiumLimiters,
} = require("../../middlewares/limiter.middleware.js");

// Controller
const { singleUrlGenerate } = require("./url.controllers.js");

// Route
urlCreateRoute.post(
  "/create",
  optionalAuth, // free users can pass without login
  (req, res, next) => {
    // Premium -> protect + premium limiter
    if (req.user && req.user.accountType.toLowerCase() === "premium") {
      return UrlPremiumLimiters(req, res, () => {
        protect(req, res, next);
      });
    }
    // Free -> free limiter + quota check
    return UrlFreeLimiters(req, res, () => {
      accountQuota(req, res, next);
    });
  },
  restrictedAliasesMiddleware,
  singleUrlGenerate
);

module.exports = urlCreateRoute;
