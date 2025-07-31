import express from "express";
import { createImage } from "../controllers/image.controller.js";
import { requireAuth } from "@clerk/express";
import imageUpload from "../middlewares/imageUpload.js";

const router = express.Router();

// router.get("/", requireAuth(), getUsers);
// router.get("/:userId", requireAuth(), getUser);
// router.post("/isKYCVerified", requireAuth(), isKYCVerified);
router.post("/create", imageUpload, createImage);
// router.delete("/:userId", requireAuth(), deleteUser);
// router.put("/:userId", requireAuth(), eSignatureUpload, updateUser);

export default router;
