import { Router } from "express";
import { login, register } from "../../controllers/index.js";

const authRouter = Router();

authRouter.post("/register", register);
authRouter.post("/login", login);

export { authRouter };
