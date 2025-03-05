import express from "express";
import { isKYCVerified, createUser } from "../controllers/user.controller.js";

const router = express.Router();

router.post("/isKYCVerified", isKYCVerified);
router.post("/create", createUser);

export default router;
