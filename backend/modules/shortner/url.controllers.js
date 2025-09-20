const bcrypt = require("bcryptjs");
const { singleUrlSchema, bulkUrlSchema } = require("./url.validation");
const URL = require("./url.model");

const config = require("../../config/config");

const baseUrl = config.baseUrl;
const { nanoid } = require("nanoid");

// Single Url Generation
const singleUrlGenerate = async (req, res, next) => {
  try {
    // Request Validation
    const { error, value } = singleUrlSchema.validate(req.body);

    if (error) {
      return res.status(400).json({
        status: 400,
        message: error.details[0].message,
      });
    }
    // Destructing Values
    const { originalUrl, customAlias, password, expiresAt } = value;

    // Creating Unique ShortID
    let shortId;

    if (customAlias) {
      const existingAlias = await URL.findOne({ customAlias });

      if (existingAlias) {
        return res.status(400).json({
          status: 400,
          message: "Alias already taken",
        });
      }
      shortId = customAlias;
    } else {
      shortId = nanoid(6);
    }

    // Hashing Password and Storing in DB for Protected URL

    let hashPassword;
    if (password) {
      hashPassword = await bcrypt.hash(password, 12);
    }

    // Adding Expriry To Urls
    let expiryDate = null;

    if (expiresAt) {
      expiryDate = new Date(expiresAt);

      // Check if it's a valid date
      if (isNaN(expiryDate.getTime())) {
        return res.status(400).json({
          status: 400,
          message: "Invalid expiration date format",
        });
      }

      // Must be in the future
      if (expiryDate <= new Date()) {
        return res.status(400).json({
          status: 400,
          message: "Expiration date must be in the future",
        });
      }
    }

    const urlData = {
      userId: req.user ? req.user.id : "",
      originalUrl,
      shortId,
      ip: req.user ? null : req.ip,
    };

    if (customAlias) urlData.customAlias = customAlias;
    if (hashPassword) urlData.password = hashPassword;
    if (expiryDate) urlData.expiresAt = expiryDate;

    const newUrl = new URL(urlData);
    await newUrl.save();

    // Responce sending
    res.status(200).json({
      status: 200,
      message: "Url Shorten successfully",
      originalUrl,
      shortId: shortId,
      customAlias: customAlias || null,
      expiresAt: expiryDate ? expiryDate.toISOString() : null,
      newUrl: `${baseUrl}/${shortId}`,
    });
  } catch (err) {
    return next(err);
  }
};
// Bult Url Generation
const bulkUrlGenerator = async (req, res, next) => {
  try {
    const { error, value } = bulkUrlSchema.validate(req.body);

    if (error) {
      return res.status(400).json({
        status: 400,
        message: error.details[0].message,
      });
    }

    const { urls } = value;

    urls.forEach((url) => {});
  } catch (err) {
    return next(err);
  }
};

// URL Redirection
const redirectUrl = async (req, res, next) => {
  try {
    const shortId = req.params.shortId;

    if (!shortId) {
      return res.status(400).json({
        message: "Unable to get short id",
      });
    }

    const docDB = await URL.findOne({
      $or: [{ shortId }, { customAlias: shortId }],
    });

    if (!docDB) {
      return res.status(400).json({
        status: 400,
        message: "Short Id Not Exists ❌",
      });
    }

    if (docDB.expiresAt && docDB.expiresAt.getTime() < Date.now()) {
      return res.status(410).json({
        status: 410,
        message: "Link expired",
      });
    }

    if (!docDB.isActive) {
      return res.status(403).json({ message: "This link is no longer active" });
    }

    if (docDB.password) {
      const { password } = req.body;

      const isMatch = await bcrypt.compare(password, docDB.password);
      if (!password || !isMatch) {
        return res.status(403).json({
          status: 403,
          message: "Password required to visit this site",
        });
      }
    }

    const ip = req.headers["x-forwarded-for"] || req.connection.remoteAddress;
    const userAgent = req.headers["user-agent"];

    docDB.clicks += 1;
    docDB.clicsStat.push({
      ip,
      userAgent,
      timestamps: new Date(),
      location: req.headers["cf-ipcountry"],
    });

    await docDB.save();

    res.redirect(docDB.originalUrl);
  } catch (err) {
    return next(err);
  }
};

module.exports = { singleUrlGenerate, redirectUrl };
