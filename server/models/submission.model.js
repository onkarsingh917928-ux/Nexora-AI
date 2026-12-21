import mongoose from "mongoose";

const submissionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },

    problemId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "DailyProblem",
      required: true
    },

    problemTitle: {
      type: String,
      required: true
    },

    language: {
      type: String,
      enum: ["java", "cpp", "python"],
      required: true
    },

    code: {
      type: String,
      required: true
    },

    status: {
      type: String,
      enum: [
        "Accepted",
        "Wrong Answer",
        "Compilation Error",
        "Runtime Error",
        "Time Limit Exceeded"
      ],
      required: true
    },

    passedTestCases: {
      type: Number,
      default: 0
    },

    totalTestCases: {
      type: Number,
      default: 0
    },

    executionTime: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

const Submission = mongoose.model("Submission", submissionSchema);

export default Submission;