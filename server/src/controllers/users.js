import { User } from "../db/models/index.js";

export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find();

    return res.json({
      success: true,
      data: users,
    });
  } catch (error) {}

  return res.json({
    success: true,
    message: "Users route",
  });
};

export const updateUser = (req, res) => {
  res.json({
    success: true,
    message: "Users route",
  });
};

export const deleteUser = (req, res) => {
  res.json({
    success: true,
    message: "Users route",
  });
};
