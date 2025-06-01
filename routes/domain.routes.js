import express from "express";
import { requireAuth } from "@clerk/express";
import {
  createDomain,
  deleteDomain,
  getDomain,
  getDomains,
  updateDomain,
} from "../controllers/domain.controller.js";

const router = express.Router();

router.get("/", getDomains);
router.get("/:domainId", getDomain);
router.post("/create", createDomain);
router.delete("/:domainId", deleteDomain);
router.put("/:domainId", updateDomain);

export default router;
