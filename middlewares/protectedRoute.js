import jwt from "jsonwebtoken";

export const protectedRoute = async (req, res, next) => {
  try {
    const token = req.cookies.jwt;

    if (!token)
      return res
        .status(401)
        .json({ error: "Unauthorized: No Token Provided!" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (!decoded)
      return res.status(401).json({ error: "Unauthorized: Invalid Token!" });

    next();
  } catch (error) {
    console.error("Error in Protected Route Middleware:", error.message);

    res.status(500).json({ error: "Internal server error! No Valid token!" });
  }
};
