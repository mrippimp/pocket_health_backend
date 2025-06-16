import mongoose from "mongoose";

const addressSchema = new mongoose.Schema(
  {
    houseNumber: {
      type: String,
    },
    street: {
      type: String,
    },
    village: {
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

export default mongoose.model("Address", addressSchema);
