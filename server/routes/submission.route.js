
import express from "express";

import {
  submitSolution,
  getMySubmissions,
  getSubmissionDetails
} from "../controllers/submission.controller.js";

import isAuth from "../middlewares/isAuth.js";

const submissionRouter = express.Router();

submissionRouter.post("/submit", isAuth, submitSolution);

submissionRouter.get("/my-submissions", isAuth, getMySubmissions);

submissionRouter.get("/:id", isAuth, getSubmissionDetails);

export default submissionRouter;
