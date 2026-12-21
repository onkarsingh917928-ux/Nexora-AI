
import mongoose from "mongoose";

const dailyProblemAssignmentSchema = new mongoose.Schema(
  {
    date: {
      type: String,
      required: true,
      unique: true
    },

    problemId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "DailyProblem",
      required: true
    }
  },
  {
    timestamps: true
  }
);

const DailyProblemAssignment = mongoose.model(
  "DailyProblemAssignment",
  dailyProblemAssignmentSchema
);

export default DailyProblemAssignment;
