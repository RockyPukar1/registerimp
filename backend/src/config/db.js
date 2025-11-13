import mongoose from "mongoose";

export const connectDB = () => {
  console.log("Connecting to MongoDB...");
  mongoose.connect("mongodb://localhost:27017/registerimp", )
    .then(() => {
      console.log("Connected to MongoDB");
    })
    .catch((err) => {
      console.error("Error connecting to MongoDB:", err);
    });
}