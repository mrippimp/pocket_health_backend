import mongoose from "mongoose";

const imageSchema = new mongoose.Schema(
  {
    imageName: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },
    imagePath: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },
    alt: {
      type: String,
      required: true,
      unique: true,
    },
    width: {
      type: Number,
      required: true,
    },
    height: {
      type: Number,
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Image", imageSchema);
