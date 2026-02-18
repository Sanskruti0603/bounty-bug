import mongoose from "mongoose";
import GLOBALS from "../config/constant.js";
async function connectToDatabase() {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(GLOBALS.MONGODB_URI);
    console.log("MongoDB Connected.");
  } catch (error) {
    console.log("Error while connecting to db.", error);
  }
}

export default connectToDatabase;
