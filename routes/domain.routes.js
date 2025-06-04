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

router.get("/", requireAuth(), getDomains);
router.get("/:domainId", requireAuth(), getDomain);
router.post("/create", requireAuth(), createDomain);
router.delete("/:domainId", requireAuth(), deleteDomain);
router.put("/:domainId", requireAuth(), updateDomain);

export default router;
