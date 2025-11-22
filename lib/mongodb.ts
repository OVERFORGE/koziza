import mongoose from "mongoose";

let isConnected = false;

const connectDB = async () => {
  if (isConnected) {
    // console.log("MongoDB already connected");
    return;
  }

  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is missing in environment variables");
  }

  mongoose.set("strictQuery", true);

  const db = await mongoose.connect(process.env.MONGODB_URI);

  isConnected = db.connections[0].readyState === 1;

  console.log("MongoDB Connected");
};

export default connectDB;
