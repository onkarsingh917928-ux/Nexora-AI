
import mongoose from "mongoose";

// Problem examples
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

// Test cases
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

// Main Daily Problem Schema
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
    default: null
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

    // Language-wise starter code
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

     driverCode: {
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


    testCases: {
      type: [testCaseSchema],
      default: []
    },

    explanation: {
      type: String,
      default: ""
    },

    // Language-wise solutions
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
  {
    timestamps: true
  }
);

const DailyProblem = mongoose.model(
  "DailyProblem",
  dailyProblemSchema
);

export default DailyProblem;
