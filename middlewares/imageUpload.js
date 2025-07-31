import multer from "multer";
import path from "path";

// Storage configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/images");
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(
      null,
      `${file.fieldname}${uniqueSuffix}${path.extname(file.originalname)}`
    );
  },
});

// File filter: Only accept JPG files
const fileFilter = (req, file, cb) => {
  if (file.mimetype === "image/jpg" || file.mimetype === "image/jpeg") {
    cb(null, true);
  } else {
    cb(new Error("Only JPG/JPEG files are allowed"), false);
  }
};

// File size limit: 1MB
const limits = {
  fileSize: 1 * 1024 * 1024, // 1MB
};

const upload = multer({ storage, fileFilter, limits });

const imageUpload = (req, res, next) => {
  upload.single("image")(req, res, function (err) {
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

export default imageUpload;
