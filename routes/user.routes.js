import express from "express";
import { isKYCVerified, createUser } from "../controllers/user.controller.js";
import { protectedRoute } from "../middlewares/protectedRoute.js";

const router = express.Router();

router.post("/isKYCVerified", protectedRoute, isKYCVerified);
router.post("/create", protectedRoute, createUser);

export default router;
