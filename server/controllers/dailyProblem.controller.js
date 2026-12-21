
import DailyProblem from "../models/dailyProblem.model.js";
import DailyProblemAssignment from "../models/dailyProblemAssignment.model.js";

const getTodayDate = () => {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(new Date());
};

// Get or create today's assignment
const getOrCreateTodayAssignment = async () => {
  const today = getTodayDate();

  let assignment = await DailyProblemAssignment.findOne({
    date: today
  });

  if (assignment) return assignment;

  const usedProblemIds = await DailyProblemAssignment.distinct(
    "problemId"
  );

  const availableProblem = await DailyProblem.findOne({
    _id: { $nin: usedProblemIds }
  }).sort({ createdAt: 1 });

  if (!availableProblem) {
    throw new Error(
      "No unused daily problems available. Add more problems to the database."
    );
  }

  try {
    assignment = await DailyProblemAssignment.create({
      date: today,
      problemId: availableProblem._id
    });

    return assignment;
  } catch (error) {
    if (error.code === 11000) {
      return await DailyProblemAssignment.findOne({
        date: today
      });
    }

    throw error;
  }
};

// GET /api/daily-problem/today
export const getDailyProblem = async (req, res) => {
  try {
    const assignment = await getOrCreateTodayAssignment();

    const problem = await DailyProblem.findById(
      assignment.problemId
    ).select("-testCases -solution -__v");

    if (!problem) {
      return res.status(404).json({
        success: false,
        message: "Assigned problem not found."
      });
    }

    return res.status(200).json({
      success: true,
      problem
    });
  } catch (error) {
    console.error("Get daily problem error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch daily problem."
    });
  }
};

// GET /api/daily-problem/:date
export const getProblemByDate = async (req, res) => {
  try {
    const { date } = req.params;

    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return res.status(400).json({
        success: false,
        message: "Invalid date format. Use YYYY-MM-DD."
      });
    }

    const assignment = await DailyProblemAssignment.findOne({
      date
    });

    if (!assignment) {
      return res.status(404).json({
        success: false,
        message: "Problem not found for this date."
      });
    }

    const problem = await DailyProblem.findById(
      assignment.problemId
    ).select("-testCases -solution -__v");

    if (!problem) {
      return res.status(404).json({
        success: false,
        message: "Assigned problem not found."
      });
    }

    return res.status(200).json({
      success: true,
      problem
    });
  } catch (error) {
    console.error("Get problem by date error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch problem."
    });
  }
};

// GET /api/daily-problem/library
export const getProblemLibrary = async (req, res) => {
  try {
    const { difficulty, search, page = 1, limit = 50 } = req.query;

    const filter = {};

    if (difficulty && ["Easy", "Medium", "Hard"].includes(difficulty)) {
      filter.difficulty = difficulty;
    }

    if (search && search.trim()) {
      filter.title = {
        $regex: search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
        $options: "i"
      };
    }

    const safePage = Math.max(1, Number(page) || 1);
    const safeLimit = Math.min(100, Math.max(1, Number(limit) || 50));

    const [problems, total] = await Promise.all([
      DailyProblem.find(filter)
        .select("title slug difficulty topics")
        .sort({ difficulty: 1, title: 1 })
        .skip((safePage - 1) * safeLimit)
        .limit(safeLimit)
        .lean(),

      DailyProblem.countDocuments(filter)
    ]);

    return res.status(200).json({
      success: true,
      total,
      page: safePage,
      limit: safeLimit,
      totalPages: Math.ceil(total / safeLimit),
      problems
    });
  } catch (error) {
    console.error("Get problem library error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch problem library."
    });
  }
};

export const getProblemBySlug = async (req, res) => {
  try {
    const { slug } = req.params;

    const problem = await DailyProblem.findOne({ slug })
      .select("-testCases -solution -__v");

    if (!problem) {
      return res.status(404).json({
        success: false,
        message: "Problem not found",
      });
    }

    return res.status(200).json({
      success: true,
      problem,
    });
  } catch (error) {
    console.error("Get problem by slug error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch problem",
    });
  }
};
