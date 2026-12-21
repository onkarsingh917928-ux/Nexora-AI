
import express from "express";

import {
  getDailyProblem,
  getProblemByDate,
  getProblemBySlug,
  getProblemLibrary
} from "../controllers/dailyProblem.controller.js";

const dailyProblemRouter = express.Router();

// Problem library
dailyProblemRouter.get("/library", getProblemLibrary);

// Today's problem
dailyProblemRouter.get("/today", getDailyProblem);
dailyProblemRouter.get("/", getDailyProblem);

// Problem by slug
dailyProblemRouter.get("/by-slug/:slug", getProblemBySlug);

// Previous problem by date
dailyProblemRouter.get("/by-date/:date", getProblemByDate);

export default dailyProblemRouter;
