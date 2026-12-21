
import express from "express";

import {
  generateQuestion,
  evaluateAnswer,
  generateImprovementPlan
} from "../controllers/interview.controller.js";

import {
  saveInterview,
  getInterviewHistory
} from "../controllers/interviewHistory.controller.js";

import isAuth from "../middlewares/isAuth.js";

const interviewRouter = express.Router();

// Interview generation and evaluation
interviewRouter.post("/question", generateQuestion);
interviewRouter.post("/evaluate", evaluateAnswer);

// Saved interviews
interviewRouter.post("/save", isAuth, saveInterview);
interviewRouter.get("/history", isAuth, getInterviewHistory);

// AI improvement plan
interviewRouter.get(
  "/improvement-plan",
  isAuth,
  generateImprovementPlan
);

export default interviewRouter;
