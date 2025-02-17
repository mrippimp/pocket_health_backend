import dotenv from "dotenv";
import express from "express";

// Importing Routes
import userRoutes from "./routes/user.routes.js";

// Config
import { connectDB } from "./config/mongoDB.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 50000;

// Middlewares
app.use(express.json({ limit: "5mb" }));
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/users", userRoutes);

app.listen(PORT, () => {
  connectDB();
  console.log(`Server is running on port ${PORT}`);
});
