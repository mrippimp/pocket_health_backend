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

export const updateDomain = (req, res) => {};

export const deleteDomain = (req, res) => {};
