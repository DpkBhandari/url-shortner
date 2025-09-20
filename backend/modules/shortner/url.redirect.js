const express = require("express");
const redirectRoute = express.Router();

const { redirectUrl } = require("./url.controllers.js");
redirectRoute.get("/:shortId", redirectUrl);

module.exports = redirectRoute;
