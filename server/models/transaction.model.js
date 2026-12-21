
import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },

    type: {
      type: String,
      enum: ["credit", "debit"],
      required: true
    },

    amount: {
      type: Number,
      required: true,
      min: 1
    },

    balanceAfter: {
      type: Number,
      required: true,
      min: 0
    },

    source: {
      type: String,
      enum: [
        "interview",
        "resume_analysis",
        "purchase",
        "bonus",
        "refund"
      ],
      required: true
    },

    description: {
      type: String,
      trim: true,
      default: ""
    },

    paymentId: {
      type: String,
      default: null
    },

    orderId: {
      type: String,
      default: null
    },

    status: {
      type: String,
      enum: ["completed", "pending", "failed"],
      default: "completed"
    }
  },
  {
    timestamps: true
  }
);

const Transaction = mongoose.model("Transaction", transactionSchema);

export default Transaction;
