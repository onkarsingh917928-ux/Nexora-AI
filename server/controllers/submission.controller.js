
import Submission from "../models/submission.model.js";
import DailyProblem from "../models/dailyProblem.model.js";
import codeExecution from "../config/codeExecution.js";

const COMPILERS = {
  java: "openjdk-25",
  cpp: "g++-15",
  python: "python-3.14"
};

// Normalize output before comparing expected and actual results.
const normalizeOutput = (value) =>
  String(value ?? "")
    .trim()
    .replace(/\r\n/g, "\n")
    .replace(/\s*([,\[\]{}()])\s*/g, "$1")
    .replace(/\s+/g, " ");

export const submitSolution = async (req, res) => {
  try {
    const { problemId, language, code } = req.body;

    // Validate request
    if (!problemId || !language || !code?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Problem, language and code are required."
      });
    }

    if (!COMPILERS[language]) {
      return res.status(400).json({
        success: false,
        message: "Unsupported programming language."
      });
    }

    if (code.length > 20000) {
      return res.status(400).json({
        success: false,
        message: "Code is too large."
      });
    }

    // Find problem
    const problem = await DailyProblem.findById(problemId);

    if (!problem) {
      return res.status(404).json({
        success: false,
        message: "Problem not found."
      });
    }

    const testCases = problem.testCases || [];

    if (testCases.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No test cases available."
      });
    }

    let passed = 0;
    let totalExecutionTime = 0;
    let finalStatus = "Accepted";

    // Execute every test case
    for (let i = 0; i < testCases.length; i++) {
      const testCase = testCases[i];

      try {
        const response = await codeExecution.post(
          "/api/run-code-sync/",
          {
            compiler: COMPILERS[language],
            code,
            input: testCase.input || "",
            time_limit: 5
          }
        );

        const result = response.data || {};

        totalExecutionTime += Number(result.time) || 0;

        console.log(`Test Case ${i + 1}:`, {
          output: result.output,
          expected: testCase.expectedOutput,
          error: result.error,
          exit_code: result.exit_code
        });

        // Compilation or runtime error
        if (result.error) {
          finalStatus =
            result.exit_code === undefined ||
            result.exit_code === null
              ? "Compilation Error"
              : "Runtime Error";

          break;
        }

        // Compare normalized outputs
        const actualOutput = normalizeOutput(result.output);
        const expectedOutput = normalizeOutput(
          testCase.expectedOutput
        );

        if (actualOutput !== expectedOutput) {
          finalStatus = "Wrong Answer";
          break;
        }

        passed++;

      } catch (error) {
        console.error(
          `Test Case ${i + 1} execution error:`,
          error.response?.data || error.message
        );

        finalStatus = "Runtime Error";
        break;
      }
    }

    // Save submission
    const submission = await Submission.create({
      userId: req.userId,
      problemId: problem._id,
      problemTitle: problem.title,
      language,
      code,
      status: finalStatus,
      passedTestCases: passed,
      totalTestCases: testCases.length,
      executionTime: totalExecutionTime
    });

    return res.status(200).json({
      success: true,
      message: "Submission evaluated successfully.",
      submission: {
        id: submission._id,
        status: finalStatus,
        passedTestCases: passed,
        totalTestCases: testCases.length,
        executionTime: totalExecutionTime
      }
    });

  } catch (error) {
    console.error("Submit solution error:", error);

    return res.status(500).json({
      success: false,
      message: "Submission failed. Please try again."
    });
  }
};


// Get logged-in user's submissions
export const getMySubmissions = async (req, res) => {
  try {
    const userId = req.userId;

    const submissions = await Submission.find({ userId })
      .select("-code")
      .sort({ createdAt: -1 })
      .limit(100)
      .lean();

    const total = await Submission.countDocuments({ userId });

    const accepted = await Submission.countDocuments({
      userId,
      status: "Accepted"
    });

    const rejected = total - accepted;

    return res.status(200).json({
      success: true,
      stats: {
        total,
        accepted,
        rejected
      },
      submissions
    });

  } catch (error) {
    console.error("Get submissions error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch submission history."
    });
  }
};


// Get one submission's details
export const getSubmissionDetails = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id || !/^[0-9a-fA-F]{24}$/.test(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid submission ID."
      });
    }

    const submission = await Submission.findOne({
      _id: id,
      userId: req.userId
    }).lean();

    if (!submission) {
      return res.status(404).json({
        success: false,
        message: "Submission not found."
      });
    }

    return res.status(200).json({
      success: true,
      submission
    });

  } catch (error) {
    console.error("Submission details error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch submission details."
    });
  }
};
