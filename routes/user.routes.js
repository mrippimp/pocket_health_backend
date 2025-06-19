import express from "express";
import {
  isKYCVerified,
  createUser,
  getUsers,
  getUser,
  deleteUser,
  updateUser,
} from "../controllers/user.controller.js";
import { requireAuth } from "@clerk/express";
import eSignatureUpload from "../middlewares/eSignatureUpload.js";
// import extractBearerToken from "../middlewares/extractBearerToken.js";

const router = express.Router();

// router.use(extractBearerToken);

router.get("/", getUsers);
router.get("/:userId", getUser);
router.post("/isKYCVerified", requireAuth(), isKYCVerified);
router.post("/create", requireAuth(), eSignatureUpload, createUser);
router.delete("/:userId", deleteUser);
router.put("/:userId", eSignatureUpload, updateUser);

export default router;
