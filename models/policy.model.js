import mongoose from "mongoose";

const policySchema = new mongoose.Schema(
  {
    number: {
      type: String,
      unique: true,
      default: "",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Policy", policySchema);
