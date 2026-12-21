
import express from "express";
import { runCode } from "../controllers/codeExecution.controller.js";
import isAuth from "../middlewares/isAuth.js";

const codeExecutionRouter = express.Router();

codeExecutionRouter.post("/run", isAuth, runCode);

export default codeExecutionRouter;
