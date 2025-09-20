const app = require("./app");
const config = require("./config/config");
const connectDB = require("./config/mongoDB");

const mongo_url = config.mongo_url;
console.log(`Mongo URL :  ${mongo_url}`);

const port = config.port;
console.log(`Port :  ${port}`);

const phase = config.phase;
console.log(`Phase :  ${phase}`);

const baseUrl = config.baseUrl;
console.log(`Base Url :  ${baseUrl}`);

const connectServer = async () => {
  try {
    await connectDB(mongo_url);
    const server = app.listen(port, () => {
      console.log(`Server Started : http://localhost:${port}/`);
    });

    server.on("error", (err) => {
      console.error(`Connection failed on server: ${err.message}`);
    });
  } catch (err) {
    console.error(
      `Something went wrong while starting the server: ${err.message}`
    );
  }
};

connectServer();
