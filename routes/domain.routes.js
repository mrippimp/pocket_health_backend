import express from "express";
import { requireAuth } from "@clerk/express";
import {
  createDomain,
  getDomain,
  getDomains,
} from "../controllers/domain.controller.js";

const router = express.Router();

router.get("/", getDomains);
router.get("/:domainId", getDomain);
router.post("/create", createDomain);

export default router;
