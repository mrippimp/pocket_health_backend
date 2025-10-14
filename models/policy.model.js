import mongoose from "mongoose";

const policySchema = new mongoose.Schema(
  {
    number: {
      type: String,
      unique: true,
      sparse: true, // allows multiple documents with null/undefined
      trim: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Policy", policySchema);
