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

router.get("/", getEmployers);
router.get("/:employerId", getEmployer);
router.post("/create", createEmployer);
router.delete("/:employerId", deleteEmployer);
router.put("/:employerId", updateEmployer);

export default router;
