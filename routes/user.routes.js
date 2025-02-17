import express from "express";
import { isKYCVerified } from "../controllers/user.controller.js";

const router = express.Router();

router.post("/isKYCVerified", isKYCVerified);

export default router;
