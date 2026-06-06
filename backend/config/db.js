// connection of mongodb database

const mongoose = require("mongoose");
const url = process.env.MONGO_URI || "mongodb://localhost:27017/Task_Managment";

async function connectDb() {
  try {
    await mongoose.connect(url);
    console.log("Database connected successfully");
  } catch (err) {
    console.error("Database connection error:", err);
    process.exit(1);
  }
}

module.exports = connectDb;
