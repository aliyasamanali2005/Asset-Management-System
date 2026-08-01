import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI?.trim();
console.log("RAW URI:", process.env.MONGO_URI);
    console.log("Using MongoDB URI:", uri?.replace(/\/\/.*?:.*?@/, "//***:***@"));

    await mongoose.connect(uri!);

    console.log("✅ MongoDB Connected");
  } catch (error) {
    console.error("❌ MongoDB Connection Error");
    console.error(error);
    process.exit(1);
  }
};