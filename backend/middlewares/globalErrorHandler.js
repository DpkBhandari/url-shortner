const config = require("../config/config");
const globalErrorHandler = (err, req, res, next) => {
  const statusCode = err.status || 500;
  const errMessage = err.message || "Internal Server Error ";

  if (statusCode) {
    res.status(statusCode).json({
      status: statusCode,
      message: errMessage,
      errStack:
        config.phase.toLowerCase() === "development" ? err.stack : "Kuch Bhi ",
    });
  }
};

module.exports = globalErrorHandler;
