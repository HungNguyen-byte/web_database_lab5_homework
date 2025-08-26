import mongoose from "mongoose";

export async function connectDB(uri) {
  mongoose.set("strictQuery", true);
  await mongoose.connect(uri, { dbName: "mern_ecomm_hw5" });
  console.log("✅ MongoDB connected");
}
