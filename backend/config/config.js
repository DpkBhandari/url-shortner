require("dotenv").config({ path: __dirname + "/.env" });

const config = {
  port: process.env.PORT,
  mongo_url: process.env.CONNECTION_STRING,
  phase: process.env.PHASE || "development",
  secret: process.env.SECRET_KEY || "sufhi9sdhihdivsdhvisdvcs",
  pass_email: process.env.PASS_EMAIL || PASS_EMAIL2,
  email: process.env.EMAIL || EMAIL2,
  baseUrl: ` ${process.env.BASEURL}:${process.env.PORT}`,
  freeLimit: process.env.FREE_LIMIT || 5,
};
module.exports = Object.freeze(config);
