import Domain from "../models/domain.model.js";

export const getDomains = async (req, res) => {
  try {
    const domains = await Domain.find();

    if (!domains.length)
      return res.status(200).json({ message: "No Domains Found!" });

    res.status(200).json({ domains });
  } catch (error) {
    console.error("Error in Getting Domains:", error.message);

    res.status(500).json({ error: "Internal Server Error!" });
  }
};

export const getDomain = (req, res) => {};

export const createDomain = async (req, res) => {
  try {
    const { domain } = req.body;

    if (!domain)
      return res.status(400).json({ error: "Please enter a Domain Name!" });

    const isDomainExists = await Domain.findOne({ name: domain });
    if (isDomainExists)
      return res.status(400).json({ error: "Domain already exists!" });

    const newDomain = new Domain({ name: domain });

    await newDomain.save();

    res.status(201).json({ message: "Domain Successfully Created!" });
  } catch (error) {
    console.error("Error in Adding Domain:", error.message);

    res.status(500).json({ error: "Internal Server Error!" });
  }
};

export const updateDomain = (req, res) => {};

export const deleteDomain = (req, res) => {};
