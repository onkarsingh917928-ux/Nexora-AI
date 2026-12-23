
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

// ==========================================
// CORS CONFIGURATION
// ==========================================

const allowedOrigins = (
  process.env.CLIENT_URLS || "http://localhost:5173"
)
  .split(",")
  .map((url) => url.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests without an Origin header (health checks, etc.)
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true
  })
);

// ==========================================
// MIDDLEWARES
// ==========================================

app.use(express.json({ limit: "2mb" }));
app.use(cookieParser());

// ==========================================
// API ROUTES
// ==========================================

app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);
app.use("/api/interview", interviewRouter);
app.use("/api/daily-problem", dailyProblemRouter);
app.use("/api/code", codeExecutionRouter);
app.use("/api/submission", submissionRouter);
app.use("/api/resume", resumeRouter);

// ==========================================
// HOME / HEALTH CHECK
// ==========================================

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Nexora AI API is running"
  });
});
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    status: "healthy",
    message: "Nexora AI backend is running"
  });
});


const PORT = process.env.PORT || 8000;

const startServer = async () => {
  try {
    await connectDB();

    const server = app.listen(PORT, "0.0.0.0", () => {
   console.log(`Nexora AI server running on port ${PORT}`);
   console.log("Allowed frontend origins:", allowedOrigins);
  });

server.keepAliveTimeout = 65000;
server.headersTimeout = 66000;
  } catch (error) {
    console.error("Server startup failed:", error);
    process.exit(1);
  }
};

startServer();
