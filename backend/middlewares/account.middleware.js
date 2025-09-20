// Limiting Free user to user Link shorning feature

const config = require("../config/config");
const URL = require("../modules/shortner/url.model");

const freeLimit = config.freeLimit;

const accountQuota = async (req, res, next) => {
  try {
    const userId = req.user ? req.user.id : null;
    let ip = req.ip;

    let identifier = userId || ip;

    let dayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);

    let usedLink = await URL.countDocuments({
      $and: [
        { userId: userId || null },
        { createdAt: { $gte: dayAgo } },
        { ...(userId ? {} : { ip: ip }) },
      ],
    });

    if (usedLink > freeLimit) {
      return res.status(403).json({
        status: 403,
        message: "Free quota exceeded. Upgrade to Premium for more links.",
      });
    }

    next();
  } catch (err) {
    return next(err);
  }
};

module.exports = accountQuota;
