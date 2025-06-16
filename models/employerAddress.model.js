import mongoose from "mongoose";

const employerAddressSchema = new mongoose.Schema(
  {
    unitOrBldg: {
      type: String,
    },
    street: {
      type: String,
    },
    barangay: {
      type: String,
    },
    cityOrTown: {
      type: String,
    },
    province: {
      type: String,
    },
    zipCode: {
      type: String,
    },
    country: {
      type: String,
    },
  },
  { timestamps: true }
);

export default mongoose.model("EmployerAddress", employerAddressSchema);
