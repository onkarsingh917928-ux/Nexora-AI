
import Interview from "../models/interview.model.js";
import User from "../models/user.model.js";
import Transaction from "../models/transaction.model.js";

const INTERVIEW_COST = 10;

// ==========================================
// 1. SAVE COMPLETED INTERVIEW
// ==========================================

export const saveInterview = async (req, res) => {
  let interview = null;
  let creditsDeducted = false;
  let debitTransaction = null;

  try {
    const {
      role,
      difficulty,
      mode,
      duration,
      questions,
      idempotencyKey
    } = req.body;

    // Basic validation
    if (
      !role ||
      !difficulty ||
      !Array.isArray(questions) ||
      questions.length === 0 ||
      questions.length > 20
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid interview data."
      });
    }

    if (!idempotencyKey || typeof idempotencyKey !== "string") {
      return res.status(400).json({
        success: false,
        message: "Missing interview request key. Please try again."
      });
    }

    // Validate each question
    for (const item of questions) {
      if (
        typeof item.question !== "string" ||
        typeof item.answer !== "string" ||
        typeof item.score !== "number" ||
        item.score < 0 ||
        item.score > 10
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid question or evaluation data."
        });
      }
    }

    // Check if this interview was already saved
    const existingInterview = await Interview.findOne({
      user: req.userId,
      idempotencyKey
    });

    if (existingInterview) {
      if (existingInterview.creditCharged) {
        return res.status(200).json({
          success: true,
          message: "Interview already saved.",
          interview: existingInterview,
          alreadySaved: true
        });
      }

      return res.status(409).json({
        success: false,
        message: "Interview save is already processing. Please retry."
      });
    }

    // Calculate average score
    const totalScore =
      questions.reduce((sum, item) => sum + item.score, 0) /
      questions.length;

    // Prepare question data
    const formattedQuestions = questions.map((item) => ({
      question: item.question,
      answer: item.answer,
      score: item.score,
      feedback: item.feedback || "",
      strengths: Array.isArray(item.strengths)
        ? item.strengths
        : [],
      improvements: Array.isArray(item.improvements)
        ? item.improvements
        : [],
      idealAnswer: item.idealAnswer || "",
      skillScores: Array.isArray(item.skillScores)
        ? item.skillScores
        : []
    }));

    // Create interview record first
    interview = await Interview.create({
      user: req.userId,
      idempotencyKey,
      creditCharged: false,
      role,
      difficulty,
      mode: mode || "text",
      duration: Number(duration) || 0,
      questions: formattedQuestions,
      totalScore,
      status: "completed"
    });

    // Atomically deduct credits only if the user has enough
    const updatedUser = await User.findOneAndUpdate(
      {
        _id: req.userId,
        credits: { $gte: INTERVIEW_COST }
      },
      {
        $inc: { credits: -INTERVIEW_COST }
      },
      { new: true }
    );

    if (!updatedUser) {
      await Interview.deleteOne({ _id: interview._id });
      interview = null;

      return res.status(402).json({
        success: false,
        message: "Insufficient credits. You need 10 credits to save an interview."
      });
    }

    creditsDeducted = true;

    // Record the credit deduction
    debitTransaction = await Transaction.create({
      user: req.userId,
      type: "debit",
      amount: INTERVIEW_COST,
      balanceAfter: updatedUser.credits,
      source: "interview",
      description: "Completed AI interview",
      status: "completed"
    });

    // Mark interview as charged
    interview.creditCharged = true;
    await interview.save();

    return res.status(201).json({
      success: true,
      message: "Interview saved successfully. 10 credits deducted.",
      interview,
      credits: updatedUser.credits
    });

  } catch (error) {
    console.error("Save interview error:", error);

    // Handle duplicate requests
    if (error.code === 11000) {
      const existingInterview = await Interview.findOne({
        user: req.userId,
        idempotencyKey: req.body.idempotencyKey
      });

      if (existingInterview?.creditCharged) {
        return res.status(200).json({
          success: true,
          message: "Interview already saved.",
          interview: existingInterview,
          alreadySaved: true
        });
      }

      return res.status(409).json({
        success: false,
        message: "Interview save is already processing. Please retry."
      });
    }

    // Compensate if credits were deducted but saving failed
    if (creditsDeducted) {
      try {
        const refundedUser = await User.findByIdAndUpdate(
          req.userId,
          { $inc: { credits: INTERVIEW_COST } },
          { new: true }
        );

        if (debitTransaction) {
          await Transaction.create({
            user: req.userId,
            type: "credit",
            amount: INTERVIEW_COST,
            balanceAfter: refundedUser.credits,
            source: "refund",
            description: "Refund for failed interview save",
            status: "completed"
          });
        }
      } catch (refundError) {
        console.error("Credit refund error:", refundError);
      }
    }

    if (interview) {
      try {
        await Interview.deleteOne({ _id: interview._id });
      } catch (deleteError) {
        console.error("Interview cleanup error:", deleteError);
      }
    }

    return res.status(500).json({
      success: false,
      message: "Unable to save interview. Please try again."
    });
  }
};

// ==========================================
// 2. GET INTERVIEW HISTORY
// ==========================================

export const getInterviewHistory = async (req, res) => {
  try {
    const interviews = await Interview.find({
      user: req.userId
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      total: interviews.length,
      interviews
    });

  } catch (error) {
    console.error("Get interview history error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch interview history."
    });
  }
};