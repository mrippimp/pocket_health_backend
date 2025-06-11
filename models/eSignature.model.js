import mongoose from "mongoose";

const eSignatureSchema = new mongoose.Schema(
  {
    eSignaturePath: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("ESignature", eSignatureSchema);
