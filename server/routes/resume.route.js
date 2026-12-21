
import express from "express";

import isAuth from "../middlewares/isAuth.js";
import uploadResume from "../middlewares/uploadResume.js";
import { analyzeResume } from "../controllers/resume.controller.js";

const resumeRouter = express.Router();

// Analyze uploaded PDF resume
resumeRouter.post(
  "/analyze",
  isAuth,
  uploadResume.single("resume"),
  analyzeResume,
  (error, req, res, next) => {
    console.error("Resume upload error:", error);

    if (error.code === "LIMIT_FILE_SIZE") {
      return res.status(400).json({
        success: false,
        message: "Resume PDF must be smaller than 5 MB."
      });
    }

    return res.status(400).json({
      success: false,
      message: error.message || "Resume upload failed."
    });
  }
);

export default resumeRouter;