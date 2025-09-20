const joi = require("joi");

// Single Links Short
const singleUrlSchema = joi.object(
  {
    originalUrl: joi
      .string()
      .uri({ scheme: ["https", "http"] })
      .required()
      .messages({
        "string-empty": "Original URL is required",
        "string.uri": "Must be a valid URL starting with http or https ",
      }),

    customAlias: joi.string().alphanum().min(3).max(20).optional().messages({
      "string.alphanum": "Custom alias can only contain letters and numbers",
      "string.min": "Custom alias must be at least 3 characters",
      "string.max": "Custom alias cannot exceed 20 characters",
    }),
    password: joi.string().min(6).max(18).optional().messages({
      "string.min": "Password must be at least 6 characters",
      "string.max": "Password cannot exceed 20 characters",
    }),

    expiresAt: joi.date().greater("now").optional().messages({
      "date.greater": "Expiration date must be in the future",
      "date.base": "Must be a valid date",
    }),
  },
  { stripUnknown: true }
);

//Bulk Short Url Shortener
const bulkUrlSchema = joi.object(
  {
    urls: joi.array().min(1).max(25).required().messages({
      "array.min": "At least 1 URL is required",
      "array.max": "Cannot shorten more than 25 URLs at once",
    }),
  },
  { stripUnknown: true }
);

module.exports = { singleUrlSchema, bulkUrlSchema };
