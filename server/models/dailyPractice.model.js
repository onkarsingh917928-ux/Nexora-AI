
import mongoose from "mongoose";

// Example schema
const exampleSchema = new mongoose.Schema(
  {
    input: {
      type: String,
      required: true
    },
    output: {
      type: String,
      required: true
    },
    explanation: {
      type: String,
      default: ""
    }
  },
  { _id: false }
);

// Test case schema
const testCaseSchema = new mongoose.Schema(
  {
    input: {
      type: String,
      required: true
    },
    expectedOutput: {
      type: String,
      required: true
    },
    isHidden: {
      type: Boolean,
      default: false
    }
  },
  { _id: false }
);

// Daily problem schema
const dailyProblemSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    slug: {
      type: String,
      required: true,
      unique: true
    },

    date: {
      type: String,
      required: true,
      unique: true
    },

    description: {
      type: String,
      required: true
    },

    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Hard"],
      required: true
    },

    topics: {
      type: [String],
      default: []
    },

    examples: {
      type: [exampleSchema],
      default: []
    },

    constraints: {
      type: [String],
      default: []
    },

    hints: {
      type: [String],
      default: []
    },

    // Starter code for all supported languages
    starterCode: {
      java: {
        type: String,
        default: ""
      },

      cpp: {
        type: String,
        default: ""
      },

      python: {
        type: String,
        default: ""
      }
    },

    // Test cases
    testCases: {
      type: [testCaseSchema],
      default: []
    },

    // Editorial explanation
    explanation: {
      type: String,
      default: ""
    },

    // Official solutions
    solution: {
      java: {
        type: String,
        default: ""
      },

      cpp: {
        type: String,
        default: ""
      },

      python: {
        type: String,
        default: ""
      }
    }
  },
  { timestamps: true }
);

const DailyProblem = mongoose.model(
  "DailyProblem",
  dailyProblemSchema
);

export default DailyProblem;
