
import multer from "multer";

// Store uploaded PDF temporarily in memory.
const storage = multer.memoryStorage();

const fileFilter = (req, file, callback) => {
  const isPdf =
    file.mimetype === "application/pdf" &&
    file.originalname.toLowerCase().endsWith(".pdf");

  if (!isPdf) {
    return callback(new Error("Only PDF resumes are allowed."));
  }

  callback(null, true);
};

const uploadResume = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5 MB
  }
});

export default uploadResume;