const logHeaders = (req, res, next) => {
  console.log("Request Headers:", req.headers);
  next();
};

export default logHeaders;
