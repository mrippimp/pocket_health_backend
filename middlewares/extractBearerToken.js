const extractBearerToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (authHeader && authHeader.startsWith("Bearer ")) {
    const token = authHeader.split(" ")[1];
    console.log("Token:", token);
  } else {
    console.log("No Bearer Token found");
  }

  next();
};

export default extractBearerToken;
