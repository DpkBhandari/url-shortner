const jwt = require("jsonwebtoken");
const config = require("../config/config");
const User = require("../modules/user/user.model");

const jwt_key = config.secret;

// Login For Premium users
const protect = async (req, res, next) => {
  try {
    let token;

    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return res
        .status(401)
        .json({ status: 401, message: "Not authorized ,token missing" });
    }

    const decoded = jwt.verify(token, jwt_key);

    const user = await User.findById(decoded.id).select("-password");
    if (!user) {
      return res.status(401).json({
        status: 401,
        message: "Not authorized, user not found",
      });
    }
    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({
      status: 401,
      message: "Not authorized ,token invalid or expired",
    });
  }
};

// Free users
const optionalAuth = async (req, res, next) => {
  try {
    let token;
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];
      const decoded = jwt.verify(token, jwt_key);
      const user = await User.findById(decoded.id).select("-password");
      if (user) {
        req.user = user;
      }
    }
    // Agar token nahi hai to req.user null hi rahega
    next();
  } catch (err) {
    // Invalid token ke case me bhi route execute ho
    req.user = null;
    next();
  }
};

module.exports = { protect, optionalAuth };
