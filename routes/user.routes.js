import express from "express";
import {
  isKYCVerified,
  createUser,
  getUsers,
  getUser,
  deleteUser,
  updateUser,
  getMembers,
  getMembersCount,
} from "../controllers/user.controller.js";
import { requireAuth } from "@clerk/express";
import eSignatureUpload from "../middlewares/eSignatureUpload.js";
// import extractBearerToken from "../middlewares/extractBearerToken.js";

const router = express.Router();

// router.use(extractBearerToken);

router.get("/", requireAuth(), getUsers);
router.get("/members/count", getMembersCount);
router.get("/members", requireAuth(), getMembers);
router.get("/:userId", requireAuth(), getUser);
router.post("/isKYCVerified", requireAuth(), isKYCVerified);
router.post("/create", requireAuth(), eSignatureUpload, createUser);
router.delete("/:userId", requireAuth(), deleteUser);
router.put("/:userId", requireAuth(), eSignatureUpload, updateUser);

export default router;
