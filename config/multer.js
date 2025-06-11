import multer from "multer";
import path from "path";

// Storage configuration
export const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/e-signatures");
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(
      null,
      `${file.fieldname}${uniqueSuffix}${path.extname(file.originalname)}`
    );
  },
});

// File filter (only PNG)
export const fileFilter = (req, file, cb) => {
  if (file.mimetype === "image/png") {
    cb(null, true);
  } else {
    cb(new Error("Only PNG files are allowed"), false);
  }
};

// File size limit (1MB)
export const limits = {
  fileSize: 1 * 1024 * 1024,
};
