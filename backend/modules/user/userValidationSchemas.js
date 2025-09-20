const joi = require("joi");

const registerSchema = joi
  .object({
    name: joi.string().min(3).max(30).required(),

    email: joi
      .string()
      .email({
        minDomainSegments: 2,
        tlds: { allow: ["com", "net", "org", "in"] },
      })
      .required()
      .messages({
        "string.email": "Please enter valid email address.",
      }),

    phone: joi
      .string()
      .pattern(/^[0-9]{10}$/)
      .optional(),
    password: joi
      .string()
      .min(8)
      .max(64)
      .pattern(
        new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&]).{8,18}$")
      )
      .required()
      .messages({
        "string.pattern.base":
          "Password must contain uppercase, lowercase, number, and special character.",
      }),
    confirmPassword: joi
      .string()
      .required()
      .valid(joi.ref("password"))
      .messages({
        "any.only": "Passwords do not match",
        "string.empty": "Confirm password is required",
      }),

    role: joi.string().valid("admin", "mod", "user").default("user"),
  })
  .unknown(false);

const loginSchema = joi
  .object({
    email: joi
      .string()
      .email({
        minDomainSegments: 2,
        tlds: { allow: ["com", "net", "in", "org"] },
      })
      .required()
      .messages({
        "string.email": "Please enter valid email address.",
      }),
    password: joi.string().min(8).required(),
  })
  .unknown(false);

module.exports = {
  registerSchema,
  loginSchema,
};
