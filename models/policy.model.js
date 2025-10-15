import mongoose from "mongoose";

const policySchema = new mongoose.Schema(
  {
    number: {
      type: String,
      unique: true,
      sparse: true, // only enforce uniqueness for non-null values
      trim: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Policy", policySchema);
