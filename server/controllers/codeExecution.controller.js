
import codeExecution from "../config/codeExecution.js";

const COMPILERS = {
  java: "openjdk-25",
  cpp: "g++-15",
  python: "python-3.14"
};

export const runCode = async (req, res) => {
  try {
    const { language, code, input = "" } = req.body;

    // Validate language
    if (!COMPILERS[language]) {
      return res.status(400).json({
        success: false,
        message: "Unsupported language."
      });
    }

    // Validate code
    if (typeof code !== "string" || !code.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please provide code."
      });
    }

    if (code.length > 20000) {
      return res.status(400).json({
        success: false,
        message: "Code is too large."
      });
    }

    if (typeof input !== "string" || input.length > 50000) {
      return res.status(400).json({
        success: false,
        message: "Invalid input."
      });
    }

    const response = await codeExecution.post(
      "/api/run-code-sync/",
      {
        compiler: COMPILERS[language],
        code,
        input,
        time_limit: 5
      }
    );

    const result = response.data;

    return res.status(200).json({
      success: true,
      output: result.output || "",
      error: result.error || "",
      status: result.status,
      exitCode: result.exit_code,
      executionTime: result.time,
      memory: result.memory
    });

  } catch (error) {
    console.error(
      "Code execution error:",
      error.response?.data || error.message
    );

    return res.status(500).json({
      success: false,
      message: "Code execution failed. Please try again."
    });
  }
};