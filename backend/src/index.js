import express from "express";
import cors from "cors";

import authRoute from "./routes/auth.route.js";
import { connectDB } from "./config/db.js";

const app = express();
connectDB();

app.use(cors())
app.use(express.json());
app.use(express.urlencoded({ extended: true }))

app.use("/api", authRoute);
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
})
app.use((err, _req, res, _next) => {
  res.status(500).json({ message: "Internal Server Error", error: err.message });
})

app.listen(3000, () => {
  console.log("Server is running on port 3000");
})