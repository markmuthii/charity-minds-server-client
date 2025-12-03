import { Router } from "express";
import {
  deleteUser,
  getAllUsers,
  updateUser,
} from "../../controllers/index.js";

const usersRouter = Router();

usersRouter.get("/", getAllUsers);
usersRouter.put("/:id", updateUser);
usersRouter.delete("/:id", deleteUser);

export { usersRouter };
