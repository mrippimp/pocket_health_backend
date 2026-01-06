import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

// Importing Routes
import userRoutes from "./routes/user.routes.js";
import domainRoutes from "./routes/domain.routes.js";
import featuredVideoRoutes from "./routes/featuredVideo.routes.js";
import employerRoutes from "./routes/employer.routes.js";
import imageRoutes from "./routes/image.routes.js";

// Config
import { connectDB } from "./config/mongoDB.js";
import clerk from "./config/clerk.js"; // Clerk middleware

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

// List of allowed origins
const allowedOrigins = [
  /https?:\/\/([a-z0-9-]+\.)*localhost:3000$/,
  "https://pocketlabs.ph",
  "https://buenavista.pocketlabs.ph",
  "https://guinayangan.pocketlabs.ph",
  "https://dpwhcoop.pocketlabs.ph",
  "https://pnp.pocketlabs.ph",
  "https://nosu.pocketlabs.ph",
  "https://nosuffa.pocketlabs.ph",
  "https://guagua.pocketlabs.ph",
  "https://antipolo.pocketlabs.ph",
  "https://pasig.pocketlabs.ph",
  "https://malabon.pocketlabs.ph",
  "https://dict.pocketlabs.ph",
  "https://pockethealth.pocketlabs.ph",
];

// CORS configuration
const corsOptions = {
  origin: allowedOrigins,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true, // Enable credentials if needed
};

// Middlewares
app.use(express.json({ limit: "5mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(clerk); // Clerk middleware for authentication
app.use(cookieParser());
app.use(cors(corsOptions));
app.use("/uploads", express.static("uploads"));

// Routes
app.use("/api/user", userRoutes);
app.use("/api/domain", domainRoutes);
app.use("/api/featured-video", featuredVideoRoutes);
app.use("/api/employer", employerRoutes);
app.use("/api/image", imageRoutes);

app.listen(PORT, () => {
  connectDB();
  console.log(`Server is running on port ${PORT}`);
});
