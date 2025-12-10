import mongoose from "mongoose";
import Employer from "../models/employer.model.js";

export const getEmployers = async (req, res) => {
  try {
    const employers = await Employer.find();

    res.status(200).json({ employers });
  } catch (error) {
    console.error("Error in Getting Employers:", error.message);

    res.status(500).json({ error: "Internal Server Error!" });
  }
};

export const getEmployer = async (req, res) => {
  try {
    const { employerId } = req.params;

    // If the id is not moongoose object ID format
    if (!mongoose.Types.ObjectId.isValid(employerId))
      return res.status(400).json({ error: "Invalid Employer ID format!" });

    const employer = await Employer.findById(employerId);
    if (!employer)
      return res.status(404).json({ error: "Employer not found!" });

    res.status(200).json({ employer });
  } catch (error) {
    console.error("Error in Getting Employer:", error.message);

    res.status(500).json({ error: "Internal Server Error!" });
  }
};

export const createEmployer = async (req, res) => {
  try {
    const { name, userLimit } = req.body;

    if (!name || !userLimit)
      return res
        .status(400)
        .json({ error: "Please provide the required fields!" });

    const isEmployerExists = await Employer.findOne({ name });
    if (isEmployerExists)
      return res.status(400).json({ error: "Employer already exists!" });

    const newEmployer = new Employer({ name, userLimit });

    await newEmployer.save();

    res.status(201).json({ message: "Employer Successfully Created!" });
  } catch (error) {
    console.error("Error in Adding Employer:", error.message);

    res.status(500).json({ error: "Internal Server Error!" });
  }
};

export const updateEmployer = async (req, res) => {
  try {
    const { employerId } = req.params;
    const { name, userLimit } = req.body;

    // If the id is not moongoose object ID format
    if (!mongoose.Types.ObjectId.isValid(employerId))
      return res.status(400).json({ error: "Invalid Employer ID format!" });

    if (!name || !userLimit)
      return res
        .status(400)
        .json({ error: "Please provide the required fields!" });

    const isEmployerExists = await Employer.findOne({
      name,
      _id: { $ne: employerId },
    });
    if (isEmployerExists)
      return res.status(400).json({ error: "Employer already exists!" });

    const newEmployer = await Employer.findByIdAndUpdate(
      employerId,
      {
        name,
        userLimit,
      },
      { new: true }
    );

    if (!newEmployer)
      return res.status(404).json({ error: "Featured Video not found!" });

    res.status(200).json(newEmployer);
  } catch (error) {
    console.error("Error in Updating Employer:", error.message);

    res.status(500).json({ error: "Internal Server Error!" });
  }
};

export const deleteEmployer = async (req, res) => {
  try {
    const { employerId } = req.params;

    // If the id is not moongoose object ID format
    if (!mongoose.Types.ObjectId.isValid(employerId))
      return res.status(400).json({ error: "Invalid Employer ID format!" });

    const employer = await Employer.findByIdAndDelete(employerId);
    if (!employer)
      return res.status(404).json({ error: "Employer not found!" });

    res.status(200).json({ message: "Employer Successfully Deleted!" });
  } catch (error) {
    console.error("Error in Deleting Employer:", error.message);

    res.status(500).json({ error: "Internal Server Error!" });
  }
};
