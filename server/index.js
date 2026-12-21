
import "dotenv/config";
import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";

import connectDB from "./config/connectDB.js";

import authRouter from "./routes/auth.route.js";
import userRouter from "./routes/user.route.js";
import interviewRouter from "./routes/interview.route.js";
import dailyProblemRouter from "./routes/dailyProblem.route.js";
import codeExecutionRouter from "./routes/codeExecution.route.js";
import submissionRouter from "./routes/submission.route.js";
import resumeRouter from "./routes/resume.route.js";

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true
  })
);

app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);
app.use("/api/interview", interviewRouter);
app.use("/api/daily-problem", dailyProblemRouter);
app.use("/api/code", codeExecutionRouter);
app.use("/api/submission", submissionRouter);
app.use("/api/resume", resumeRouter);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "InterviewIQ.AI API is running"
  });
});

const PORT = process.env.PORT || 8000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error);
    process.exit(1);
  }
};

startServer();
