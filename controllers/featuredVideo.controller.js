import mongoose from "mongoose";
import FeaturedVideo from "../models/featuredVideo.model.js";

export const getFeaturedVideos = async (req, res) => {
  try {
    const featuredVideos = await FeaturedVideo.find().populate(
      "domain",
      "name"
    );

    res.status(200).json({ featuredVideos });
  } catch (error) {
    console.error("Error in Getting Featured Videos:", error.message);

    res.status(500).json({ error: "Internal Server Error!" });
  }
};

export const getFeaturedVideo = async (req, res) => {
  try {
    const { featuredVideoId } = req.params;

    // If the id is not moongoose object ID format
    if (!mongoose.Types.ObjectId.isValid(featuredVideoId))
      return res
        .status(401)
        .json({ error: "Invalid Featured Video ID format!" });

    const featuredVideo = await FeaturedVideo.findById(
      featuredVideoId
    ).populate("domain", "name");
    if (!featuredVideo)
      return res.status(404).json({ error: "Featured Video not found!" });

    res.status(200).json({ featuredVideo });
  } catch (error) {
    console.error("Error in Getting Featured Video:", error.message);

    res.status(500).json({ error: "Internal Server Error!" });
  }
};

export const createFeaturedVideo = async (req, res) => {
  try {
    const { domain, link } = req.body;

    if (!mongoose.Types.ObjectId.isValid(domain))
      return res
        .status(401)
        .json({ error: "Invalid Featured Video Domain ID format!" });

    if (!domain || !link)
      return res
        .status(400)
        .json({ error: "Please provide the required fields!" });

    const isDomainExists = await FeaturedVideo.findOne({ domain });
    if (isDomainExists)
      return res.status(400).json({ error: "Domain already exists!" });

    const newFeaturedVideo = new FeaturedVideo({ domain, link });

    await newFeaturedVideo.save();

    res.status(201).json({ message: "Featured Video Successfully Created!" });
  } catch (error) {
    console.error("Error in Adding Featured Video:", error.message);

    res.status(500).json({ error: "Internal Server Error!" });
  }
};

export const updateFeaturedVideo = async (req, res) => {
  try {
    const { featuredVideoId } = req.params;
    const { domain, link } = req.body;

    // If the id is not moongoose object ID format
    if (
      !mongoose.Types.ObjectId.isValid(domain) ||
      !mongoose.Types.ObjectId.isValid(featuredVideoId)
    )
      return res
        .status(401)
        .json({ error: "Invalid Featured Video ID format!" });

    if (!domain || !link)
      return res
        .status(400)
        .json({ error: "Please provide the required fields!" });

    const isDomainExists = await FeaturedVideo.findOne({
      domain,
      _id: { $ne: featuredVideoId },
    });
    if (isDomainExists)
      return res.status(400).json({ error: "Domain already exists!" });

    const newFeaturedVideo = await FeaturedVideo.findByIdAndUpdate(
      featuredVideoId,
      {
        domain,
        link,
      },
      { new: true }
    ).populate("domain", "name");

    if (!newFeaturedVideo)
      return res.status(404).json({ error: "Featured Video not found!" });

    res.status(200).json(newFeaturedVideo);
  } catch (error) {
    console.error("Error in Updating Featured Video:", error.message);

    res.status(500).json({ error: "Internal Server Error!" });
  }
};

export const deleteFeaturedVideo = async (req, res) => {
  try {
    const { featuredVideoId } = req.params;

    // If the id is not moongoose object ID format
    if (!mongoose.Types.ObjectId.isValid(featuredVideoId))
      return res
        .status(401)
        .json({ error: "Invalid Featured Video ID format!" });

    const featuredVideo = await FeaturedVideo.findByIdAndDelete(
      featuredVideoId
    );
    if (!featuredVideo)
      return res.status(404).json({ error: "Featured Video not found!" });

    res.status(200).json({ message: "Featured Video Successfully Deleted!" });
  } catch (error) {
    console.error("Error in Deleting Featured Video:", error.message);

    res.status(500).json({ error: "Internal Server Error!" });
  }
};
