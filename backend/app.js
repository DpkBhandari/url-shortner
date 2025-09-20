const express = require("express");
const app = express();
const helmet = require("helmet");
const morgan = require("morgan");
const cors = require("cors");

// Rate-limiters
const { globalLimiter } = require("./middlewares/limiter.middleware");

// User Login & Register Routes
const userRouter = require("./modules/user/user.routes");
const globalErrorHandler = require("./middlewares/globalErrorHandler");

// Url Creatiion & Redirection  Routes
const urlCreateRoute = require("./modules/shortner/url.createRoute");
const redirectRoute = require("./modules/shortner/url.redirect");

// HTTP Errors

const createErrors = require("http-errors");

//Buid in Middlewares

app.use(helmet()); // Security
app.use(cors()); // who can user  our endpoint
app.use(morgan("dev")); //Logs
app.use(express.json({ limit: "10kb" })); // limit incoming data from headers

// PUblic URL | anyone can access
app.use("/", redirectRoute);

// Rate Limiter
app.use(globalLimiter);

// Base Route
app.get("/", (req, res) => {
  res.send("<h1>Server Running ...</h1>");
});

// Global Error Handler
app.get("/test", (req, res, next) => {
  const error = createErrors(400, "fucked Up");

  return next(error);
});

// Public User Routes
app.use("/api/v1/user", userRouter);

// Protected URL Routes | only logged in user can
app.use("/api/v1/shorten", urlCreateRoute);

app.use(globalErrorHandler);
module.exports = app;
