import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

// Importing Routes
import userRoutes from "./routes/user.routes.js";

// Config
import { connectDB } from "./config/mongoDB.js";
import clerk from "./config/clerk.js"; // Clerk middleware

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;
const corsOptions = {
  origin:
    process.env.NODE_ENV === "development"
      ? /https?:\/\/([a-z0-9-]+\.)*localhost:3000$/
      : new RegExp(`https?:\/\/([a-z0-9-]+\.)*${process.env.LIVE_URL}$/`),
};

// Middlewares
app.use(express.json({ limit: "5mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(clerk); // Clerk middleware for authentication
app.use(cookieParser());
app.use(cors(corsOptions));

// Routes
app.use("/api/user", userRoutes);

app.listen(PORT, () => {
  connectDB();
  console.log(`Server is running on port ${PORT}`);
});
