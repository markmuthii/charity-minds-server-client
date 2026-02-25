import { connect } from "mongoose";

export const connectDB = async () => {
  try {
    await connect(process.env.MONGO_URI);

    console.log("Database connection successful");
  } catch (error) {
    console.log("Mongoose Connection Error:", error);

    process.exit(1);
  }
};
