import User from "../models/user.model.js";
import Address from "../models/address.model.js";
import EmployerAddress from "../models/employerAddress.model.js";
import DependentBeneficiary from "../models/dependentBeneficiary.model.js";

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
      sameAddress,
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

    let newPresentAddressData, newPermanentAddressData;

    if (
      !firstName ||
      !lastName ||
      !dateOfBirth ||
      !gender ||
      !email ||
      !contactNumber
    ) {
      return res
        .status(401)
        .json({ error: "Please fill in all required fields!" });
    }

    const isEmailExists = await User.findOne({ email });
    if (isEmailExists)
      return res.status(401).json({ error: "Email already exists!" });

    if (!sameAddress) {
      const newPresentAddress = new Address(presentAddress);
      const newPermanentAddress = new Address(permanentAddress);

      newPresentAddressData = await newPresentAddress.save();
      newPermanentAddressData = await newPermanentAddress.save();
    } else {
      const newPresentAddress = new Address(presentAddress);

      newPresentAddressData = await newPresentAddress.save();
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
      permanentAddress: sameAddress
        ? newPresentAddressData._id
        : newPermanentAddressData._id,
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

    res.status(200).json({ message: "User Created Successfully!" });
  } catch (error) {
    console.error("Error in Creating User:", error.message);

    res.status(500).json({ error: "Internal Server Error!" });
  }
};
