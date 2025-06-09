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

router.get("/", requireAuth(), getFeaturedVideos);
router.get("/:featuredVideoId", requireAuth(), getFeaturedVideo);
router.post("/create", requireAuth(), createFeaturedVideo);
router.delete("/:featuredVideoId", requireAuth(), deleteFeaturedVideo);
router.put("/:featuredVideoId", requireAuth(), updateFeaturedVideo);

export default router;
