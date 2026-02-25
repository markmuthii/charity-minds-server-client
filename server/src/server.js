import "dotenv/config";
import express, { json } from "express";
import { v1Router } from "./routes/v1/index.js";
import { connectDB } from "./db/config.js";

connectDB();

// Instantiate express
const app = express();

app.use(json());

// Create the routes

app.use("/api/v1", v1Router);

// Listen on a port
app.listen(3005, () => {
  console.log("Server is running on port 3005");
});
