import jwt from "jsonwebtoken";

import { User } from "../models/user.model.js";

export const registerController = (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json("All fields are required");
  }

  const user = new User({ username, email, password });

  const token = jwt.sign({ id: user._id }, "JWT_SECRET", { expiresIn: "1h" });

  user.save();

  res.json({ message: "User registered successfully", data: { token } });
}