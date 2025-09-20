const mongoose = require("mongoose");

const connectDb = async (url, retries = 3) => {
  if (!url) throw new Error("Database URL is missing");

  try {

    await mongoose.connect(url);

    const db = mongoose.connection;
    console.log("✅ MongoDB connected successfully");

    db.on("error", (err) => console.error("❌ MongoDB runtime error:", err));
    db.on("disconnected", () => console.log("⚠️ MongoDB disconnected"));
  } catch (err) {
    console.error(`❌ Failed to connect DB: ${err.message}`);

    if (retries > 0) {
      console.log(
        `🔄 Retrying connection in 5 seconds... (${retries} attempts left)`
      );
      setTimeout(() => connectDb(url, retries - 1), 5000);
    } else {
      console.error("🚫 Maximum retries reached. Exiting...");
      process.exit(1);
    }
  }
};

module.exports = connectDb;
