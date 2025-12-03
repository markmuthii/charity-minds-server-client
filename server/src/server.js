// Bring in express into the file
import express from "express";
import { v1Router } from "./routes/v1/index.js";

// Instantiate express
const app = express();

// Create the routes

app.use("/api/v1", v1Router);

// Listen on a port
app.listen(3005, () => {
  console.log("Server is running on port 3005");
});
