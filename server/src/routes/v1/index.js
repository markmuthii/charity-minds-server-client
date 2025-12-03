import { Router } from "express";
import { authRouter } from "./auth.js";
import { usersRouter } from "./users.js";

const v1Router = Router();

// app.post("/auth/register", register);
// app.post("/auth/login", login);
v1Router.use("/auth", authRouter);

// app.get("/users", getAllUsers);
// app.put("/users/:id", getAllUsers);
// app.delete("/users/:id", getAllUsers);

v1Router.use("/users", usersRouter);

export { v1Router };
