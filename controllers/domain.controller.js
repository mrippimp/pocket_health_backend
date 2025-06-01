import mongoose from "mongoose";
import Domain from "../models/domain.model.js";

export const getDomains = async (req, res) => {
  try {
    const domains = await Domain.find();

    res.status(200).json({ domains });
  } catch (error) {
    console.error("Error in Getting Domains:", error.message);

    res.status(500).json({ error: "Internal Server Error!" });
  }
};

export const getDomain = async (req, res) => {
  try {
    const { domainId } = req.params;

    // If the id is not moongoose object ID format
    if (!mongoose.Types.ObjectId.isValid(domainId))
      return res
        .status(401)
        .json({ error: "Invalid Post ID, post not found!" });

    const domain = await Domain.findById(domainId);
    if (!domain) return res.status(404).json({ error: "Domain not found!" });

    res.status(200).json({ domain });
  } catch (error) {
    console.error("Error in Getting Domain:", error.message);

    res.status(500).json({ error: "Internal Server Error!" });
  }
};

export const createDomain = async (req, res) => {
  try {
    const { domainName } = req.body;

    if (!domainName)
      return res.status(400).json({ error: "Please enter a Domain Name!" });

    const isDomainExists = await Domain.findOne({ name: domainName });
    if (isDomainExists)
      return res.status(400).json({ error: "Domain already exists!" });

    const newDomain = new Domain({ name: domainName });

    await newDomain.save();

    res.status(201).json({ message: "Domain Successfully Created!" });
  } catch (error) {
    console.error("Error in Adding Domain:", error.message);

    res.status(500).json({ error: "Internal Server Error!" });
  }
};

export const updateDomain = async (req, res) => {
  try {
    const { domainId } = req.params;
    const { domainName } = req.body;

    // If the id is not moongoose object ID format
    if (!mongoose.Types.ObjectId.isValid(domainId))
      return res
        .status(401)
        .json({ error: "Invalid Domain ID, domain name not found!" });

    if (!domainName)
      return res.status(400).json({ error: "Please enter a Domain Name!" });

    const isDomainExists = await Domain.findOne({
      name: domainName,
      _id: { $ne: domainId },
    });
    if (isDomainExists)
      return res.status(400).json({ error: "Domain already exists!" });

    const updatedDomain = await Domain.findByIdAndUpdate(
      domainId,
      {
        name: domainName,
      },
      { new: true }
    );

    if (!updatedDomain)
      return res.status(404).json({ error: "Domain not found!" });

    res.status(200).json(updatedDomain);
  } catch (error) {
    console.error("Error in Updating Domain:", error.message);

    res.status(500).json({ error: "Internal Server Error!" });
  }
};

export const deleteDomain = async (req, res) => {
  try {
    const { domainId } = req.params;

    // If the id is not moongoose object ID format
    if (!mongoose.Types.ObjectId.isValid(domainId))
      return res
        .status(401)
        .json({ error: "Invalid Domain ID, domain name not found!" });

    const domain = await Domain.findByIdAndDelete(domainId);
    if (!domain) return res.status(404).json({ error: "Domain not found!" });

    res.status(200).json({ message: "Domain Successfully Deleted!" });
  } catch (error) {
    console.error("Error in Deleting Domain:", error.message);

    res.status(500).json({ error: "Internal Server Error!" });
  }
};
