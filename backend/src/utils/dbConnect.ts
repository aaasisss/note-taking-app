import mongoose from "mongoose";
import config from "../config";

export const initailizeDB = async () => {
  try {
    console.log("this is the mongo url : ", config.DB_URL);

    await mongoose.connect(config.DB_URL);

    console.log("✅ Connected to MongoDB");
  } catch (error) {
    console.error("❌ Failed to connect to MongoDB", error);
    process.exit(1); // Terminate if DB connection fails
  }
};
