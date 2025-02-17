import userModel from "../models/user.model.js";

export const isKYCVerified = async (req, res) => {
  try {
    const { emailAddress } = req.body;

    const user = await userModel.findOne({ email: emailAddress });
    if (!user) return res.status(404).json({ error: "User not found!" });

    return res.status(200).json(user);
  } catch (error) {
    console.error("Error in isKYCVerified", error.message);

    res.statis(500).json({ error: "Internal Server Error!" });
  }
};
