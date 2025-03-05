import mongoose from "mongoose";

const dependentBeneficiarySchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
    },
    dateOfBirth: {
      type: Date,
    },
    relationship: {
      type: String,
    },
    designation: {
      type: String,
    },
  },
  { timestamps: true }
);

export default mongoose.model(
  "DependentBeneficiary",
  dependentBeneficiarySchema
);
