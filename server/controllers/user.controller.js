
import User from "../models/user.model.js";
import Transaction from "../models/transaction.model.js";

// Get current logged-in user
export const getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("-__v");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    return res.status(200).json({
      success: true,
      user
    });

  } catch (error) {
    console.error("Current User Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch user"
    });
  }
};

// Get current credit balance
export const getCreditBalance = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("credits");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    return res.status(200).json({
      success: true,
      credits: user.credits
    });

  } catch (error) {
    console.error("Credit Balance Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch credit balance"
    });
  }
};

// Get transaction history
export const getTransactionHistory = async (req, res) => {
  try {
    const transactions = await Transaction.find({
      user: req.userId
    })
      .sort({ createdAt: -1 })
      .limit(100)
      .select("-__v");

    return res.status(200).json({
      success: true,
      total: transactions.length,
      transactions
    });

  } catch (error) {
    console.error("Transaction History Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch transaction history"
    });
  }
};
