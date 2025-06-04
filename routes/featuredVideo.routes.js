import express from "express";
import { requireAuth } from "@clerk/express";
import {
  createFeaturedVideo,
  deleteFeaturedVideo,
  getFeaturedVideo,
  getFeaturedVideos,
  updateFeaturedVideo,
} from "../controllers/featuredVideo.controller.js";

const router = express.Router();

router.get("/", getFeaturedVideos);
router.get("/:featuredVideoId", getFeaturedVideo);
router.post("/create", createFeaturedVideo);
router.delete("/:featuredVideoId", deleteFeaturedVideo);
router.put("/:featuredVideoId", updateFeaturedVideo);

export default router;
