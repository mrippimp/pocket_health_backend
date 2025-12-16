import mongoose, { mongo } from "mongoose";

const toUpper = (v) => (typeof v === "string" ? v.toUpperCase() : v);

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      trim: true,
      set: toUpper,
    },
    middleName: {
      type: String,
      trim: true,
      set: toUpper,
    },
    lastName: {
      type: String,
      required: true,
      trim: true,
      set: toUpper,
    },
    dateOfBirth: {
      type: Date,
      required: true,
    },
    gender: {
      type: String,
      required: true,
    },
    civilStatus: {
      type: String,
      required: true,
      enum: ["single", "married", "widowed", "annulled", "legally-separated"],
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
      required: true,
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
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employer",
      required: true,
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
    eSignature: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ESignature",
    },
    policy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Policy",
    },
    governmentID: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("User", userSchema);
