import fs from "fs";
import path from "path";
import util from "util";
import User from "../models/user.model.js";
import Address from "../models/address.model.js";
import EmployerAddress from "../models/employerAddress.model.js";
import DependentBeneficiary from "../models/dependentBeneficiary.model.js";
import ESignature from "../models/eSignature.model.js";
import mongoose from "mongoose";

const rename = util.promisify(fs.rename);

export const isKYCVerified = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });

    if (!user) return res.status(200).json({ exists: false });

    return res.status(200).json({ user, exists: true });
  } catch (error) {
    console.error("Error in isKYCVerified:", error.message);

    res.status(500).json({ error: "Internal Server Error!" });
  }
};

export const createUser = async (req, res) => {
  try {
    const {
      firstName,
      middleName,
      lastName,
      dateOfBirth,
      gender,
      email,
      presentAddress,
      permanentAddress,
      contactNumber,
      occupation,
      title,
      employer,
      employerAddress,
      dependentBeneficiary1,
      dependentBeneficiary2,
    } = req.body;
    const tempESignaturePath = req.file.path;
    const sameAddress = req.body.sameAddress === "true" ? true : false;

    if (!mongoose.Types.ObjectId.isValid(employer))
      return res
        .status(401)
        .json({ error: "Invalid Featured Video Domain ID format!" });

    if (
      !firstName ||
      !lastName ||
      !dateOfBirth ||
      !gender ||
      !email ||
      !presentAddress ||
      !contactNumber ||
      !employer ||
      !tempESignaturePath
    ) {
      return res
        .status(401)
        .json({ error: "Please fill in all required fields!" });
    }

    const isEmailExists = await User.findOne({ email });
    if (isEmailExists)
      return res.status(401).json({ error: "Email already exists!" });

    let newPresentAddressData, newPermanentAddressData;
    if (!sameAddress) {
      const newPresentAddress = new Address(presentAddress);
      const newPermanentAddress = new Address(permanentAddress);

      newPresentAddressData = await newPresentAddress.save();
      newPermanentAddressData = await newPermanentAddress.save();
    } else {
      const newPresentAddress = new Address(presentAddress);

      newPresentAddressData = await newPresentAddress.save();
      newPermanentAddressData = newPresentAddressData;
    }

    let newEmployerAddressData = null;
    if (
      employerAddress.unitOrBldg ||
      employerAddress.street ||
      employerAddress.barangay ||
      employerAddress.cityOrTown ||
      employerAddress.province ||
      employerAddress.zipCode ||
      employerAddress.country
    ) {
      const newEmployerAddress = new EmployerAddress(employerAddress);

      newEmployerAddressData = await newEmployerAddress.save();
    }

    let newBeneficiary1Data = null,
      newBeneficiary2Data = null;
    if (
      dependentBeneficiary1.fullName ||
      dependentBeneficiary1.dateOfBirth ||
      dependentBeneficiary1.relationship ||
      dependentBeneficiary1.designation
    ) {
      const newBeneficiary1 = new DependentBeneficiary(dependentBeneficiary1);

      newBeneficiary1Data = await newBeneficiary1.save();
    }

    if (
      dependentBeneficiary2.fullName ||
      dependentBeneficiary2.dateOfBirth ||
      dependentBeneficiary2.relationship ||
      dependentBeneficiary2.designation
    ) {
      const newBeneficiary2 = new DependentBeneficiary(dependentBeneficiary2);

      newBeneficiary2Data = await newBeneficiary2.save();
    }

    const newUser = new User({
      firstName,
      middleName,
      lastName,
      dateOfBirth,
      gender,
      email,
      presentAddress: newPresentAddressData._id,
      permanentAddress: newPermanentAddressData._id,
      contactNumber,
      occupation,
      title,
      employer,
      employerAddress: newEmployerAddressData
        ? newEmployerAddressData._id
        : null,
      dependentBeneficiary1: newBeneficiary1Data
        ? newBeneficiary1Data._id
        : null,
      dependentBeneficiary2: newBeneficiary2Data
        ? newBeneficiary2Data._id
        : null,
    });

    await newUser.save();

    const userId = newUser._id.toString();
    const newFileName = `${userId}.png`;
    const newPath = path.join("uploads/e-signatures", newFileName);

    await rename(tempESignaturePath, newPath);

    // Save ESignature reference
    const newESignaturePathData = await new ESignature({
      eSignaturePath: newPath.replace(/\\/g, "/"),
    }).save();

    // Update user with eSignature
    newUser.eSignature = newESignaturePathData._id;

    res.status(200).json({ message: "User Created Successfully!" });
  } catch (error) {
    console.error("Error in Creating User:", error.message);

    res.status(500).json({ error: "Internal Server Error!" });
  }
};

export const uploadESignature = async (req, res) => {
  try {
    // Check if file exists
    if (!req.file) {
      return res.status(400).json({
        success: false,
        error: "E-signature file is required",
      });
    }

    // Create a new e-signature document
    const newSignature = new ESignature({
      signatureImage: req.file.path.replace(/\\/g, "/"),
    });

    // Save the signature
    const savedSignature = await newSignature.save();

    // Generate URL for the saved signature
    const signatureUrl = `${req.protocol}://${req.get("host")}/${
      savedSignature.signatureImage
    }`;

    res.status(201).json({
      message: "E-signature uploaded successfully",
      data: {
        _id: savedSignature._id,
        signatureUrl: signatureUrl,
        createdAt: savedSignature.createdAt,
      },
    });
  } catch (error) {
    console.error("Error uploading e-signature:", error);

    res.status(500).json({ error: "Internal Server Error!" });
  }
};

// Get an e-signature by ID
export const getESignature = async (req, res) => {
  try {
    const { id } = req.params;

    const signature = await ESignature.findById(id);

    if (!signature) {
      return res.status(404).json({
        success: false,
        error: "E-signature not found",
      });
    }

    // Generate URL for the signature
    const signatureUrl = `${req.protocol}://${req.get("host")}/${
      signature.signatureImage
    }`;

    res.status(200).json({
      success: true,
      data: {
        _id: signature._id,
        signatureUrl: signatureUrl,
        createdAt: signature.createdAt,
        updatedAt: signature.updatedAt,
      },
    });
  } catch (error) {
    console.error("Error fetching e-signature:", error);
    res.status(500).json({
      success: false,
      error: error.message || "Server Error",
    });
  }
};
