const { registerSchema, loginSchema } = require("./userValidationSchemas");

const User = require("./user.model");

const bcrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");

const { sendMail, sendWelcomeMail } = require("./email.config");

const config = require("../../config/config");
const crypto = require("crypto");


const jwt_key = config.secret;

// Register User

const register = async (req, res, next) => {
  try {
    // input validation
    const { error, value } = registerSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        status: 400,
        message: "Invalid Input",
        error: error.details.map((d) => d.message),
      });
    }

    // Destructureing Values and Checking in Mongo DB

    const { name, email, phone, password: plainPassword, role } = value;

    const existing_user = await User.findOne({
      $or: [{ email }, { phone }],
    });

    if (existing_user) {
      return res.status(409).json({
        status: 409,
        message: "Registration failed",
      });
    }

    // Password Hashing

    const hashedPassword = await bcrypt.hash(plainPassword, 12);
    // Verification Code Generation and Hashing

    const verificationCode = await crypto.randomInt(100000, 999999).toString();

    const hashedVerificationCode = await bcrypt.hash(verificationCode, 12);

    const newUser = new User({
      name,
      email,
      phone,
      password: hashedPassword,
      verificationCode: hashedVerificationCode,
      verificationExpiry: Date.now() + 5 * 60 * 1000,
    });
    await newUser.save();

    // Sending Otp To users for Verify

    try {
      await sendMail(newUser.email, verificationCode);
    } catch (mailErr) {
      console.error("❌ Failed to send verification email:", mailErr);

      await User.findByIdAndDelete(newUser._id);

      return res.status(500).json({
        status: 500,
        message: "Registration failed: could not send verification email",
      });
    }

    // Responce Sending

    const { password, ...safeUser } = newUser.toObject();

    res.status(201).json({
      status: 201,
      message: "User registered successfully",
      success: true,
      user: safeUser,
    });
  } catch (err) {
    return next(err);
  }
};

// Login User
const login = async (req, res, next) => {
  try {
    // User Validation
    const { error, value } = loginSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        status: 400,
        message: " Invalid input ",
        error: error.details[0].message,
      });
    }
    const { email, password: plainPassword } = value;

    const existing_user = await User.findOne({
      email,
    });

    if (!existing_user) {
      return res.status(401).json({
        status: 401,
        message: "Invalid credentials ",
      });
    }

    if (!existing_user.isVerified) {
      return res.status(403).json({
        status: 403,
        message: "Non-verified mail",
      });
    }

    // comparing Password
    const isMatched = await bcrypt.compare(
      plainPassword,
      existing_user.password
    );

    if (!isMatched) {
      return res.status(400).json({
        status: 400,
        message: "Invalid credentials",
      });
    }

    // Jwt Token Generation

    const tokenGeneration = await jwt.sign(
      {
        id: existing_user._id,
        role: existing_user.role,
      },
      jwt_key,
      { expiresIn: "15m" }
    );
    // Removing keys
    const { password, ...safeUser } = existing_user.toObject();

    //Responce sending
    res.status(200).json({
      status: 200,
      message: "Login successful",
      success: true,
      token: tokenGeneration,
    });
  } catch (err) {
    return next(err);
  }
};

// Verify Mail
const verifyEmail = async (req, res) => {
  try {
    const { email, verificationCode: otpCode } = req.body;

    // User Validation in DB

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        status: 400,
        message: "Verification failed ",
      });
    }

    // Checking for expiry of Otp

    if (!user.verificationExpiry || Date.now() > user.verificationExpiry) {
      return res.status(400).json({
        status: 400,
        message: "Verification failed",
      });
    }

    // Validating opt

    const isMatched = await bcrypt.compare(otpCode, user.verificationCode);

    if (!isMatched) {
      return res.status(401).json({
        status: 401,
        message: "Verification failed",
      });
    }

    user.isVerified = true;
    user.verificationCode = undefined;
    user.verificationExpiry = undefined;

    await user.save();

    try {
      await sendWelcomeMail(user.email, user.name);
    } catch (mailErr) {
      console.error("❌ Failed to send verification email:", mailErr);
    }

    // Removing and Returning Safe user

    const { password, verificationCode, verificationExpiry, ...safeUser } =
      user.toObject();

    // Jwt Token Generation

    const tokenGeneration = jwt.sign(
      {
        id: user._id,
        role: user.role,
      },
      jwt_key,
      { expiresIn: "15m" }
    );

    res.status(200).json({
      status: 200,
      message: "Verified Mail Successfully",
      user: safeUser,
      token: tokenGeneration,
    });
  } catch (err) {
    console.error(`Failed to verify email `);
    return next(err);
  }
};

const resendOtp = async (req, res) => {
  const { email } = req.body;

  const user = await User.findOne({ email });

  if (!user) {
    return res.status(404).json({
      status: 404,
      message: "user not found",
    });
  }
  try {
    const verificationCode = await crypto.randomInt(100000, 999999).toString();
    user.verificationCode = await bcrypt.hash(verificationCode, 12);
    user.verificationExpiry = Date.now() + 5 * 60 * 1000; // 5 min expiry
    await user.save();

    // Send OTP
    await sendMail(user.email, verificationCode);

    res.status(200).json({
      status: 200,
      message: "Otp sent successfully!",
    });
  } catch (err) {
    return res.status(500).json({
      status: 500,
      message: err.message,
    });
  }
};

module.exports = { register, login, verifyEmail, resendOtp };
