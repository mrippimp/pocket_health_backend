import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
    },
    middleName: {
      type: String,
    },
    lastName: {
      type: String,
      required: true,
    },
    dateOfBirth: {
      type: Date,
      required: true,
    },
    gender: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    presentAddress: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Address",
    },
    permanentAddress: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Address",
    },
    contactNumber: {
      type: String,
      required: true,
    },
    occupation: {
      type: String,
    },
    title: {
      type: String,
    },
    employer: {
      type: String,
    },
    employerAddress: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "EmployerAddress",
    },
    dependentBeneficiary1: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "DependentBeneficiary",
    },
    dependentBeneficiary2: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "DependentBeneficiary",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("User", userSchema);
