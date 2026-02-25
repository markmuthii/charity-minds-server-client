import bcrypt from "bcryptjs";
import { User } from "../db/models/index.js";

export const register = async (req, res) => {
  try {
    const { password } = req.body;

    const hashedPassword = bcrypt.hashSync(password, 10);

    req.body.password = hashedPassword;

    const newUser = await User.create(req.body);

    return res.json({
      success: true,
      message: "User registered successfully",
      data: newUser,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: "Something went wrong",
    });
  }
};

export const login = (req, res) => {
  res.json({
    success: true,
    message: "Login route 2",
  });
};
