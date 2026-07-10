const mongoose = require("mongoose");

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connect to DB");
  } catch (error) {
    console.error("DB Connection Failed:", error);
    process.exit(1); // Exit process with failure
  }
}

module.exports = { connectDB };
