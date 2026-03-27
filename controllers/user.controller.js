import fs from "fs";
import path from "path";
import util from "util";
import mongoose from "mongoose";
import User from "../models/user.model.js";
import Address from "../models/address.model.js";
import Employer from "../models/employer.model.js";
import EmployerAddress from "../models/employerAddress.model.js";
import DependentBeneficiary from "../models/dependentBeneficiary.model.js";
import ESignature from "../models/eSignature.model.js";
import Policy from "../models/policy.model.js";

const rename = util.promisify(fs.rename);

export const isKYCVerified = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email })
      .populate("presentAddress")
      .populate("permanentAddress")
      .populate("employer")
      .populate("employerAddress")
      .populate("dependentBeneficiary1")
      .populate("dependentBeneficiary2")
      .populate("eSignature")
      .populate("policy");

    if (!user) return res.status(200).json({ exists: false });

    return res.status(200).json({ user, exists: true });
  } catch (error) {
    console.error("Error in isKYCVerified:", error.message);

    res.status(500).json({ error: "Internal Server Error!" });
  }
};

export const getUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select(
        "firstName middleName lastName dateOfBirth email contactNumber employer",
      )
      .populate("employer", "name")
      .lean();

    res.status(200).json({ users });
  } catch (error) {
    console.error("Error in Getting Users:", error.message);

    res.status(500).json({ error: "Internal Server Error!" });
  }
};

export const getMembers = async (req, res) => {
  try {
    const { employer } = req.query;

    const employerId = await Employer.findOne({ name: employer }).select("_id");
    if (!employerId)
      return res.status(400).json({ error: "Invalid Employer!" });

    const members = await User.find({ employer: employerId }).populate(
      "employer",
    );

    res.status(200).json({ members });
  } catch (error) {
    console.error("Error in Getting Members:", error.message);

    res.status(500).json({ error: "Internal Server Error!" });
  }
};

export const getMembersCount = async (req, res) => {
  try {
    const membersCount = await User.aggregate([
      {
        $lookup: {
          from: "employers",
          localField: "employer",
          foreignField: "_id",
          as: "membersData",
        },
      },
      {
        $unwind: "$membersData",
      },
      {
        $group: {
          _id: "$membersData",
          count: { $sum: 1 },
        },
      },
      {
        $project: {
          _id: 0,
          name: "$_id.name",
          count: 1,
        },
      },
    ]);

    res.status(200).json(membersCount);
  } catch (error) {
    console.error("Error in Getting Members Count:", error.message);

    res.status(500).json({ error: "Internal Server Error!" });
  }
};

export const getUser = async (req, res) => {
  try {
    const { userId } = req.params;

    // If the id is not moongoose object ID format
    if (!mongoose.Types.ObjectId.isValid(userId))
      return res.status(400).json({ error: "Invalid User ID format!" });

    const user = await User.findById(userId)
      .populate("presentAddress")
      .populate("permanentAddress")
      .populate("employer")
      .populate("employerAddress")
      .populate("dependentBeneficiary1")
      .populate("dependentBeneficiary2")
      .populate("eSignature")
      .populate("policy");
    if (!user) return res.status(404).json({ error: "User not found!" });

    res.status(200).json({ user });
  } catch (error) {
    console.error("Error in Getting User:", error.message);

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
      civilStatus,
      governmentID,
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
    const tempESignaturePath = req.file ? req.file.path : null;
    const sameAddress = req.body.sameAddress === "true" ? true : false;

    if (!mongoose.Types.ObjectId.isValid(employer))
      return res.status(400).json({ error: "Invalid ID format!" });

    if (
      !firstName ||
      !lastName ||
      !dateOfBirth ||
      !gender ||
      !email ||
      !presentAddress ||
      !contactNumber ||
      !employer ||
      !civilStatus ||
      !governmentID
    ) {
      return res
        .status(400)
        .json({ error: "Please fill in all required fields!" });
    }

    if (!tempESignaturePath) {
      return res.status(400).json({ error: "E-signature is required!" });
    }

    const isEmailExists = await User.findOne({ email });
    if (isEmailExists)
      return res.status(400).json({ error: "Email already exists!" });

    let newPresentAddressData, newPermanentAddressData;
    if (!sameAddress) {
      const newPresentAddress = new Address(presentAddress);
      const newPermanentAddress = new Address(permanentAddress);

      newPresentAddressData = await newPresentAddress.save();
      newPermanentAddressData = await newPermanentAddress.save();
    } else {
      const newPresentAddress = new Address(presentAddress);
      const newPermanentAddress = new Address(presentAddress);

      newPresentAddressData = await newPresentAddress.save();
      newPermanentAddressData = await newPermanentAddress.save();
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
      civilStatus,
      governmentID,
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
      policy: null,
      eSignature: null,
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
    await newUser.save();

    res.status(200).json({ message: "User Created Successfully!" });
  } catch (error) {
    console.error("Error in Creating User:", error.message);

    res.status(500).json({ error: "Internal Server Error!" });
  }
};

export const updateUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const {
      firstName,
      middleName,
      lastName,
      dateOfBirth,
      gender,
      civilStatus,
      governmentID,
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
      policy,
    } = req.body;
    const sameAddress = req.body.sameAddress === "true" ? true : false;

    // If the id is not moongoose object ID format
    if (
      !mongoose.Types.ObjectId.isValid(userId) ||
      !mongoose.Types.ObjectId.isValid(employer)
    )
      return res.status(400).json({ error: "Invalid ID format!" });

    if (
      !firstName ||
      !lastName ||
      !dateOfBirth ||
      !gender ||
      !email ||
      !presentAddress ||
      !contactNumber ||
      !employer ||
      !civilStatus ||
      !governmentID
    ) {
      return res
        .status(400)
        .json({ error: "Please fill in all required fields!" });
    }

    const employerData = await Employer.findById(employer);
    if (!employerData) {
      return res.status(404).json({ error: "Employer not found!" });
    }

    const currentCount = await User.countDocuments({
      employer,
      _id: { $ne: userId },
    });

    if (currentCount >= employerData.userLimit) {
      return res.status(400).json({
        error: `User limit reached for employer: ${employerData.name}. Please contact the system administrator.`,
      });
    }
    // const employerData = await Employer.findById(employer);
    // if (!employerData)
    //   return res.status(404).json({ error: "Employer not found!" });

    // const currentUser = await User.findById(userId);

    // if (currentUser.employer.toString() !== employerData._id.toString()) {
    //   const currentCount = await User.countDocuments({
    //     employer,
    //     id: { $ne: userId },
    //   });

    //   if (currentCount >= employerData.userLimit) {
    //     return res.status(400).json({
    //       error: `User limit reached for employer: ${employerData.name}. Please contact the system administrator.`,
    //     });
    //   }
    // }

    const existingUser = await User.findById(userId)
      .populate("presentAddress")
      .populate("permanentAddress")
      .populate("employerAddress")
      .populate("dependentBeneficiary1")
      .populate("dependentBeneficiary2")
      .populate("eSignature");
    if (!existingUser)
      return res.status(404).json({ error: "User not found!" });

    const isEmailExists = await User.findOne({ email, _id: { $ne: userId } });
    if (isEmailExists)
      return res.status(400).json({ error: "Email already exists!" });

    const isGovernmentIDExists = await User.findOne({
      governmentID,
      _id: { $ne: userId },
    });
    if (isGovernmentIDExists)
      return res.status(400).json({ error: "Government ID already exists!" });

    const tempESignaturePath = req.file
      ? req.file.path
      : existingUser.eSignature.eSignaturePath;

    //Update Addresses
    let newPresentAddressData, newPermanentAddressData;
    if (!sameAddress) {
      // Update present address
      if (existingUser.presentAddress) {
        newPresentAddressData = await Address.findByIdAndUpdate(
          existingUser.presentAddress._id,
          presentAddress,
          { new: true },
        );
      } else {
        const newPresentAddress = new Address(presentAddress);
        newPresentAddressData = await newPresentAddress.save();
      }

      // Update permanent address
      if (existingUser.permanentAddress) {
        newPermanentAddressData = await Address.findByIdAndUpdate(
          existingUser.permanentAddress._id,
          permanentAddress,
          { new: true },
        );
      } else {
        const newPermanentAddress = new Address(permanentAddress);
        newPermanentAddressData = await newPermanentAddress.save();
      }
    } else {
      // Same address for both

      // Update present address
      if (existingUser.presentAddress) {
        newPresentAddressData = await Address.findByIdAndUpdate(
          existingUser.presentAddress._id,
          presentAddress,
          { new: true },
        );
      } else {
        const newPresentAddress = new Address(presentAddress);
        newPresentAddressData = await newPresentAddress.save();
      }

      // Update permanent address
      if (existingUser.permanentAddress) {
        newPermanentAddressData = await Address.findByIdAndUpdate(
          existingUser.permanentAddress._id,
          permanentAddress,
          { new: true },
        );
      } else {
        const newPermanentAddress = new Address(permanentAddress);
        newPermanentAddressData = await newPermanentAddress.save();
      }
    }

    // Update employer address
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
      if (existingUser.employerAddress) {
        newEmployerAddressData = await EmployerAddress.findByIdAndUpdate(
          existingUser.employerAddress._id,
          employerAddress,
          { new: true },
        );
      } else {
        const newEmployerAddress = new EmployerAddress(employerAddress);
        newEmployerAddressData = await newEmployerAddress.save();
      }
    }

    // Update beneficiaries
    let newBeneficiary1Data = null,
      newBeneficiary2Data = null;
    if (
      dependentBeneficiary1.fullName ||
      dependentBeneficiary1.dateOfBirth ||
      dependentBeneficiary1.relationship ||
      dependentBeneficiary1.designation
    ) {
      if (existingUser.dependentBeneficiary1) {
        newBeneficiary1Data = await DependentBeneficiary.findByIdAndUpdate(
          existingUser.dependentBeneficiary1._id,
          dependentBeneficiary1,
          { new: true },
        );
      } else {
        const newBeneficiary1 = new DependentBeneficiary(dependentBeneficiary1);
        newBeneficiary1Data = await newBeneficiary1.save();
      }
    }

    if (
      dependentBeneficiary2.fullName ||
      dependentBeneficiary2.dateOfBirth ||
      dependentBeneficiary2.relationship ||
      dependentBeneficiary2.designation
    ) {
      if (existingUser.dependentBeneficiary2) {
        newBeneficiary2Data = await DependentBeneficiary.findByIdAndUpdate(
          existingUser.dependentBeneficiary2._id,
          dependentBeneficiary2,
          { new: true },
        );
      } else {
        const newBeneficiary2 = new DependentBeneficiary(dependentBeneficiary2);
        newBeneficiary2Data = await newBeneficiary2.save();
      }
    }

    // Handle e-signature update
    const newFileName = `${userId}.png`;
    const newPath = path.join("uploads/e-signatures", newFileName);

    // Move new signature file (this will overwrite the existing file)
    await rename(tempESignaturePath, newPath);

    // Create eSignature record only if it doesn't exist
    let newESignatureData;
    if (existingUser.eSignature) {
      // eSignature record exists, no need to update the path since it's the same
      newESignatureData = existingUser.eSignature;
    } else {
      // Create new eSignature record
      newESignatureData = await new ESignature({
        eSignaturePath: newPath.replace(/\\/g, "/"),
      }).save();
    }

    // Handle policy number update
    let newPolicyData;
    if (policy) {
      const isPolicyNumberExists = await Policy.findOne({
        number: policy,
        _id: { $ne: existingUser.policy },
      });
      if (isPolicyNumberExists)
        return res.status(400).json({ error: "Policy Number already exists!" });

      if (!existingUser.policy) {
        const newPolicy = new Policy({ number: policy });

        newPolicyData = await newPolicy.save();
      } else {
        newPolicyData = await Policy.findByIdAndUpdate(
          existingUser.policy._id,
          {
            number: policy,
          },
          {
            new: true,
          },
        );
      }
    } else {
      newPolicyData = existingUser.policy;
    }

    // If the id is not moongoose object ID format
    // if (!mongoose.Types.ObjectId.isValid(newPolicyData._id))
    //   return res.status(400).json({ error: "Invalid ID format!" });

    // const isPolicyNumberExists = await User.findOne({
    //   policy: newPolicyData._id,
    //   _id: { $ne: userId },
    // });
    // if (isPolicyNumberExists)
    //   return res.status(400).json({ error: "Policy Number already exists!" });

    // let newPolicyData = null;
    // if (!existingUser.policy) {
    //   const newPolicy = new Policy(policy);
    //   newPolicyData = await newPolicy.save();
    // } else {
    //   newPolicyData = await Policy.findByIdAndUpdate(
    //     existingUser.policy._id,
    //     {
    //       number: policy,
    //     },
    //     {
    //       new: true,
    //     }
    //   );
    // }

    // If the id is not moongoose object ID format
    // if (!mongoose.Types.ObjectId.isValid(newPolicyData._id))
    //   return res.status(400).json({ error: "Invalid ID format!" });

    // const isPolicyNumberExists = await User.findOne({
    //   policy: newPolicyData._id,
    //   _id: { $ne: userId },
    // });
    // if (isPolicyNumberExists)
    //   return res.status(400).json({ error: "Policy Number already exists!" });

    // Update user
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      {
        firstName,
        middleName,
        lastName,
        dateOfBirth,
        gender,
        civilStatus,
        governmentID,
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
        eSignature: newESignatureData._id,
        policy: newPolicyData,
      },
      { new: true },
    );

    res.status(200).json(updatedUser);
  } catch (error) {
    console.error("Error in Updating User:", error.message);

    res.status(500).json({ error: "Internal Server Error!" });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const { userId } = req.params;

    // If the id is not moongoose object ID format
    if (!mongoose.Types.ObjectId.isValid(userId))
      return res.status(400).json({ error: "Invalid User ID format!" });

    const user = await User.findById(userId)
      .populate("presentAddress")
      .populate("permanentAddress")
      .populate("employer")
      .populate("employerAddress")
      .populate("dependentBeneficiary1")
      .populate("dependentBeneficiary2")
      .populate("eSignature");
    if (!user) return res.status(404).json({ error: "User not found!" });

    if (user.eSignature && user.eSignature.eSignaturePath) {
      const filePath = path.resolve(user.eSignature.eSignaturePath);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    const deletePromises = [];

    if (user.presentAddress) {
      deletePromises.push(Address.findByIdAndDelete(user.presentAddress._id));
    }

    if (user.permanentAddress) {
      deletePromises.push(Address.findByIdAndDelete(user.permanentAddress._id));
    }

    if (user.employerAddress) {
      deletePromises.push(
        EmployerAddress.findByIdAndDelete(user.employerAddress._id),
      );
    }

    if (user.dependentBeneficiary1) {
      deletePromises.push(
        DependentBeneficiary.findByIdAndDelete(user.dependentBeneficiary1._id),
      );
    }

    if (user.dependentBeneficiary2) {
      deletePromises.push(
        DependentBeneficiary.findByIdAndDelete(user.dependentBeneficiary2._id),
      );
    }

    if (user.policy) {
      deletePromises.push(Policy.findByIdAndDelete(user.policy._id));
    }

    if (user.eSignature) {
      deletePromises.push(ESignature.findByIdAndDelete(user.eSignature._id));
    }

    // Execute all deletions in parallel
    await Promise.all(deletePromises);

    // Finally delete the user
    await User.findByIdAndDelete(userId);

    res.status(200).json({ message: "User Successfully Deleted!" });
  } catch (error) {
    console.error("Error in Deleting User:", error.message);

    res.status(500).json({ error: "Internal Server Error!" });
  }
};
