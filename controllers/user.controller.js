import User from "../models/user.model.js";

export const isKYCVerified = async (req, res) => {
  try {
    const { emailAddress } = req.body;

    const user = await User.findOne({ email: emailAddress });

    if (!user) return res.status(200).json({ exists: false });

    return res.status(200).json({ user, exists: true });
  } catch (error) {
    console.error("Error in isKYCVerified", error.message);

    res.statis(500).json({ error: "Internal Server Error!" });
  }
};
