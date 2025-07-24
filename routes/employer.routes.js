import express from "express";
import { requireAuth } from "@clerk/express";
import {
  createEmployer,
  deleteEmployer,
  getEmployer,
  getEmployers,
  updateEmployer,
} from "../controllers/employer.controller.js";

const router = express.Router();

router.get("/", requireAuth(), getEmployers);
router.get("/:employerId", requireAuth(), getEmployer);
router.post("/create", requireAuth(), createEmployer);
router.delete("/:employerId", requireAuth(), deleteEmployer);
router.put("/:employerId", requireAuth(), updateEmployer);

export default router;
