
import mongoose from "mongoose";

const skillScoreSchema = new mongoose.Schema(
  {
    skill: {
      type: String,
      required: true,
      trim: true
    },
    score: {
      type: Number,
      min: 0,
      max: 10,
      default: 0
    }
  },
  { _id: false }
);

const questionSchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: true,
      trim: true
    },
    answer: {
      type: String,
      default: ""
    },
    score: {
      type: Number,
      min: 0,
      max: 10,
      default: 0
    },
    feedback: {
      type: String,
      default: ""
    },
    strengths: {
      type: [String],
      default: []
    },
    improvements: {
      type: [String],
      default: []
    },
    idealAnswer: {
      type: String,
      default: ""
    },
    skillScores: {
      type: [skillScoreSchema],
      default: []
    }
  },
  { _id: false }
);

const interviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },

    // Prevent duplicate interview saves and duplicate credit deductions
    idempotencyKey: {
      type: String,
      default: null
    },

    // Tracks whether 10 credits were deducted
    creditCharged: {
      type: Boolean,
      default: false
    },

    role: {
      type: String,
      required: true,
      trim: true
    },

    difficulty: {
  type: String,
  required: true,
  enum: ["Easy", "Medium", "Hard", "Intermediate","Beginner","Advanced"]
  },

    mode: {
      type: String,
      enum: ["voice", "text"],
      default: "text"
    },

    duration: {
      type: Number,
      default: 0
    },

    questions: {
      type: [questionSchema],
      required: true,
      validate: {
        validator: (questions) =>
          questions.length > 0 && questions.length <= 20,
        message: "Interview must contain between 1 and 20 questions"
      }
    },

    totalScore: {
      type: Number,
      min: 0,
      max: 10,
      default: 0
    },

    status: {
      type: String,
      enum: ["completed", "in-progress"],
      default: "completed"
    }
  },
  { timestamps: true }
);

// One idempotency key can only be used once per user
interviewSchema.index(
  { user: 1, idempotencyKey: 1 },
  {
    unique: true,
    partialFilterExpression: {
      idempotencyKey: { $type: "string" }
    }
  }
);

const Interview = mongoose.model("Interview", interviewSchema);

export default Interview;
