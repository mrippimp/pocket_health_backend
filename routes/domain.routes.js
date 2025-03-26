import express from "express";
import { requireAuth } from "@clerk/express";
import { get } from "mongoose";
import { createDomain, getDomains } from "../controllers/domain.controller.js";

const router = express.Router();

router.get("/", getDomains);
router.post("/create", createDomain);

export default router;
