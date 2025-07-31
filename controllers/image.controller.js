import fs from "fs";
import path from "path";
import util from "util";
import Image from "../models/image.model.js";

const rename = util.promisify(fs.rename);

export const createImage = async (req, res) => {
  try {
    const { imageName, alt, width, height } = req.body;
    const tempImagePath = req.file.path;

    if (!alt || !width || !height)
      return res.status(400).json({ error: "All fields are required!" });

    if (!tempImagePath)
      return res.status(400).json({ error: "Image file is required!" });

    const isImageNameExists = await Image.findOne({ imageName });
    if (isImageNameExists)
      return res.status(400).json({ error: "Image Name already exists!" });

    const newFileName = `${imageName}.jpg`;
    const newPath = path.join("uploads/images", newFileName);

    await rename(tempImagePath, newPath);

    const newImage = new Image({
      imageName,
      imagePath: newPath,
      alt,
      width: parseInt(width),
      height: parseInt(height),
    });

    newImage.save();

    res.status(201).json({ message: "Image Created Successfully!" });
  } catch (error) {
    console.error("Error in Creating Image:", error.message);

    res.status(500).json({ error: "Internal Server Error!" });
  }
};
