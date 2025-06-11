import express from "express";
import { isKYCVerified, createUser } from "../controllers/user.controller.js";
import { requireAuth } from "@clerk/express";
import imageUploadMiddleware from "../middlewares/imageUploadMiddleware.js";
// import extractBearerToken from "../middlewares/extractBearerToken.js";

const router = express.Router();

// router.use(extractBearerToken);

router.post("/isKYCVerified", requireAuth(), isKYCVerified);
router.post("/create", requireAuth(), imageUploadMiddleware, createUser);

export default router;
