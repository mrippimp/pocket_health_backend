import multer from "multer";
import { storage, fileFilter, limits } from "../config/multer.js";

const upload = multer({ storage, fileFilter, limits });

const imageUploadMiddleware = (req, res, next) => {
  upload.single("eSignature")(req, res, function (err) {
    if (err instanceof multer.MulterError) {
      // Multer-specific errors (like file too large)
      return res.status(400).json({ error: err.message });
    } else if (err) {
      // Custom fileFilter errors or other unknown errors
      return res.status(400).json({ error: err.message });
    }
    next();
  });
};

export default imageUploadMiddleware;
