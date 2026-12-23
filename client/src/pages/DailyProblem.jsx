
import React, {
  useEffect,
  useState,
  useCallback,
  useMemo,
  useRef
} from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";
import { ServerUrl } from "../config";

import {
  BsCodeSlash,
  BsLightbulb,
  BsArrowClockwise,
  BsCalendarCheck,
  BsCheckCircle,
  BsExclamationCircle,
  BsPlayFill,
  BsTerminal,
  BsCloudUpload
} from "react-icons/bs";

const LANGUAGES = [
  { id: "java", name: "Java", extension: "Main.java" },
  { id: "cpp", name: "C++", extension: "main.cpp" },
  { id: "python", name: "Python", extension: "main.py" }
];

const DEFAULT_CODES = {
  java: "",
  cpp: "",
  python: ""
};

const buildRunnableCode = (language, code, problem) => {
  const driver = problem?.driverCode?.[language];

  if (!driver) {
    throw new Error(`Execution template not available for ${language}.`);
  }

  if (!driver.includes("{{USER_CODE}}")) {
    throw new Error(`Invalid execution template for ${language}.`);
  }

  return driver.replace("{{USER_CODE}}", code);
};

const getStarterCodes = (starter) => {
  if (typeof starter === "string") {
    return {
      java: starter,
      cpp: "",
      python: ""
    };
  }

  return {
    java: starter?.java || "",
    cpp: starter?.cpp || "",
    python: starter?.python || ""
  };
};

const DailyProblem = () => {
  const [searchParams] = useSearchParams();
  const slug = searchParams.get("slug");

  const [problem, setProblem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedLanguage, setSelectedLanguage] = useState("java");
  const [codes, setCodes] = useState(DEFAULT_CODES);
  const [customInput, setCustomInput] = useState("");
  const [visibleHints, setVisibleHints] = useState([]);

  const [running, setRunning] = useState(false);
  const [runResult, setRunResult] = useState(null);

  const [submitting, setSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState(null);

  const runLock = useRef(false);
  const submitLock = useRef(false);

  const currentLanguage = useMemo(
    () => LANGUAGES.find((item) => item.id === selectedLanguage),
    [selectedLanguage]
  );

  // Fetch problem
  useEffect(() => {
    const controller = new AbortController();

    const fetchProblem = async () => {
      try {
        setLoading(true);
        setError("");
        setProblem(null);
        setRunResult(null);
        setSubmissionResult(null);
        setVisibleHints([]);
        setCodes(DEFAULT_CODES);
        setCustomInput("");
        setSelectedLanguage("java");

        const endpoint = slug
          ? `${ServerUrl}/api/daily-problem/by-slug/${encodeURIComponent(slug)}`
          : `${ServerUrl}/api/daily-problem`;

        const response = await axios.get(endpoint, {
          withCredentials: true,
          signal: controller.signal,
          timeout: 30000
        });

        if (!response.data?.success || !response.data?.problem) {
          throw new Error("Invalid response received from server.");
        }

        const data = response.data.problem;

        if (controller.signal.aborted) return;

        setProblem(data);
        setCodes(getStarterCodes(data.starterCode));

        setCustomInput(
          data.defaultInput ||
          (data.slug === "two-sum" ? "4\n2 7 11 15\n9" : "")
        );

      } catch (err) {
        if (
          axios.isCancel(err) ||
          err.code === "ERR_CANCELED"
        ) {
          return;
        }

        console.error("Problem Fetch Error:", err);

        setError(
          err.response?.data?.message ||
          err.message ||
          "Unable to load problem."
        );

      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchProblem();

    return () => controller.abort();
  }, [slug]);

  // Update code
  const handleCodeChange = useCallback((value) => {
    setCodes((prev) => ({
      ...prev,
      [selectedLanguage]: value
    }));

    setRunResult(null);
    setSubmissionResult(null);
  }, [selectedLanguage]);

  // Change language
  const handleLanguageChange = useCallback((language) => {
    setSelectedLanguage(language);
    setRunResult(null);
    setSubmissionResult(null);
  }, []);

  // Reset code
  const resetCode = useCallback(() => {
    setCodes((prev) => ({
      ...prev,
      [selectedLanguage]: getStarterCodes(problem?.starterCode)[selectedLanguage]
    }));

    setRunResult(null);
    setSubmissionResult(null);
  }, [problem, selectedLanguage]);

  // Toggle hints
  const toggleHint = useCallback((index) => {
    setVisibleHints((prev) =>
      prev.includes(index)
        ? prev.filter((item) => item !== index)
        : [...prev, index]
    );
  }, []);

  // Run code
  const handleRunCode = async () => {
    if (runLock.current || submitLock.current) return;

    const currentCode = codes[selectedLanguage];

    if (!currentCode?.trim()) {
      setRunResult({
        type: "error",
        message: "Please write your code first."
      });
      return;
    }

    if (!customInput.trim()) {
      setRunResult({
        type: "error",
        message: "Please provide custom input."
      });
      return;
    }

    runLock.current = true;

    try {
      setRunning(true);
      setRunResult(null);

      const runnableCode = buildRunnableCode(
        selectedLanguage,
        currentCode,
        problem
      );

      const response = await axios.post(
        `${ServerUrl}/api/code/run`,
        {
          language: selectedLanguage,
          code: runnableCode,
          input: customInput
        },
        {
          withCredentials: true,
          timeout: 120000
        }
      );

      const result = response.data;

      if (!result.success) {
        throw new Error(result.message || "Code execution failed.");
      }

      const hasError =
        Boolean(result.error) ||
        (
          result.exitCode !== undefined &&
          result.exitCode !== null &&
          Number(result.exitCode) !== 0
        );

      setRunResult({
        type: hasError ? "error" : "success",
        output: result.output || "",
        error: result.error || "",
        status: result.status,
        exitCode: result.exitCode,
        executionTime: result.executionTime
      });

    } catch (err) {
      console.error(
        "Run Code Error:",
        err.response?.data || err.message
      );

      setRunResult({
        type: "error",
        message:
          err.response?.data?.message ||
          err.message ||
          "Code execution failed. Please try again."
      });

    } finally {
      runLock.current = false;
      setRunning(false);
    }
  };

  // Submit solution
  const handleSubmitSolution = async () => {
    if (submitLock.current || runLock.current) return;

    const currentCode = codes[selectedLanguage];

    if (!currentCode?.trim()) {
      setSubmissionResult({
        type: "error",
        message: "Please write your solution first."
      });
      return;
    }

    if (!problem?._id) {
      setSubmissionResult({
        type: "error",
        message: "Problem ID is missing."
      });
      return;
    }

    submitLock.current = true;

    try {
      setSubmitting(true);
      setSubmissionResult(null);

      const runnableCode = buildRunnableCode(
        selectedLanguage,
        currentCode,
        problem
      );

      const response = await axios.post(
        `${ServerUrl}/api/submission/submit`,
        {
          problemId: problem._id,
          language: selectedLanguage,
          code: runnableCode
        },
        {
          withCredentials: true,
          timeout: 120000
        }
      );

      const result = response.data;

      if (!result.success || !result.submission) {
        throw new Error(result.message || "Submission failed.");
      }

      setSubmissionResult({
        type: "success",
        ...result.submission
      });

    } catch (err) {
      console.error(
        "Submit Solution Error:",
        err.response?.data || err.message
      );

      setSubmissionResult({
        type: "error",
        message:
          err.response?.data?.message ||
          err.message ||
          "Unable to submit solution."
      });

    } finally {
      submitLock.current = false;
      setSubmitting(false);
    }
  };

  // Loading screen
  if (loading) {
    return (
      <div className="min-h-screen bg-[#f6faf7] flex justify-center items-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-green-100 border-t-green-600 rounded-full animate-spin mx-auto mb-4" />

          <p className="text-green-700 font-semibold">
            Loading today's problem...
          </p>
        </div>
      </div>
    );
  }

  // Error screen
  if (error || !problem) {
    return (
      <div className="min-h-screen bg-[#f6faf7]">
        <div className="max-w-3xl mx-auto px-4 mt-16">
          <div className="bg-white rounded-2xl shadow-sm border border-red-100 p-8 text-center">
            <BsExclamationCircle
              size={40}
              className="text-red-500 mx-auto mb-4"
            />

            <h2 className="text-xl font-bold text-gray-800 mb-2">
              Unable to Load Problem
            </h2>

            <p className="text-gray-500 mb-5">
              {error || "Today's problem is not available."}
            </p>

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="bg-green-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-700 transition"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f6faf7]">
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-8">
          <div>
            <div className="flex items-center gap-2 text-green-700 font-bold text-sm mb-2">
              <BsCalendarCheck />
              DAILY CODING CHALLENGE
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              Problem of the Day
            </h1>

            <p className="text-gray-500 mt-2">
              Solve one problem every day and improve your coding skills.
            </p>
          </div>

          <div className="bg-white border border-green-100 rounded-2xl px-5 py-4">
            <p className="text-xs text-gray-400 font-semibold">
              TODAY'S DATE
            </p>

            <p className="font-bold text-gray-800 mt-1">
              {problem.date}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Problem Section */}
          <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 md:p-7">
            <div className="flex items-center gap-3 mb-5">
              <span className="text-sm font-bold text-gray-900">
                Challenge
              </span>

              <span
                className={`px-3 py-1 rounded-full text-xs font-bold ${
                  problem.difficulty === "Easy"
                    ? "bg-green-100 text-green-700"
                    : problem.difficulty === "Medium"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {problem.difficulty}
              </span>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {problem.title}
            </h2>

            {/* Topics */}
            <div className="flex flex-wrap gap-2 mb-6">
              {problem.topics?.map((topic, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-green-50 text-green-700 rounded-lg text-xs font-semibold"
                >
                  {topic}
                </span>
              ))}
            </div>

            {/* Description */}
            <div className="text-gray-600 leading-7 whitespace-pre-wrap">
              {problem.description}
            </div>

            {/* Examples */}
            <div className="mt-8">
              <h3 className="font-bold text-gray-900 text-lg mb-4">
                Examples
              </h3>

              {problem.examples?.map((example, index) => (
                <div
                  key={index}
                  className="bg-gray-50 rounded-xl p-4 mb-4 border border-gray-100"
                >
                  <p className="font-semibold text-gray-700 mb-3">
                    Example {index + 1}
                  </p>

                  <p className="text-sm text-gray-600 mb-2">
                    <strong>Input:</strong> {example.input}
                  </p>

                  <p className="text-sm text-gray-600 mb-2">
                    <strong>Output:</strong> {example.output}
                  </p>

                  {example.explanation && (
                    <p className="text-sm text-gray-500">
                      <strong>Explanation:</strong>{" "}
                      {example.explanation}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {/* Constraints */}
            <div className="mt-7">
              <h3 className="font-bold text-gray-900 text-lg mb-3">
                Constraints
              </h3>

              <ul className="list-disc pl-5 space-y-2 text-sm text-gray-600">
                {problem.constraints?.map((constraint, index) => (
                  <li key={index}>{constraint}</li>
                ))}
              </ul>
            </div>

            {/* Hints */}
            <div className="mt-8">
              <h3 className="flex items-center gap-2 font-bold text-gray-900 text-lg mb-4">
                <BsLightbulb className="text-yellow-500" />
                Hints
              </h3>

              {problem.hints?.map((hint, index) => (
                <div
                  key={index}
                  className="border border-gray-100 rounded-xl mb-3 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggleHint(index)}
                    aria-expanded={visibleHints.includes(index)}
                    className="w-full flex justify-between items-center p-4 text-left hover:bg-green-50 transition"
                  >
                    <span className="text-sm font-semibold text-gray-700">
                      Hint {index + 1}
                    </span>

                    <span className="text-green-700 text-sm font-bold">
                      {visibleHints.includes(index) ? "Hide" : "Show"}
                    </span>
                  </button>

                  {visibleHints.includes(index) && (
                    <div className="px-4 pb-4 text-sm text-gray-600">
                      {hint}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Code Editor */}
          <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden h-fit">

            {/* Editor Header */}
            <div className="p-5 border-b border-gray-100">
              <div className="flex items-center justify-between gap-3 mb-5">
                <h3 className="font-bold text-gray-900 flex items-center gap-2">
                  <BsCodeSlash className="text-green-600" size={20} />
                  Code Editor
                </h3>

                <span className="text-xs text-gray-400">
                  Select Language
                </span>
              </div>

              {/* Languages */}
              <div className="flex flex-wrap gap-2">
                {LANGUAGES.map((language) => (
                  <button
                    key={language.id}
                    type="button"
                    onClick={() => handleLanguageChange(language.id)}
                    aria-pressed={selectedLanguage === language.id}
                    className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                      selectedLanguage === language.id
                        ? "bg-green-600 text-white shadow-md shadow-green-100"
                        : "bg-gray-100 text-gray-600 hover:bg-green-50 hover:text-green-700"
                    }`}
                  >
                    {language.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Toolbar */}
            <div className="bg-[#17231d] px-5 py-3 flex items-center justify-between">
              <span className="text-sm text-gray-300">
                {currentLanguage?.extension}
              </span>

              <button
                type="button"
                onClick={resetCode}
                className="flex items-center gap-2 text-gray-300 hover:text-white text-xs font-semibold"
              >
                <BsArrowClockwise />
                Reset Code
              </button>
            </div>

            {/* Editor */}
            <div className="bg-[#101a14] p-4">
              <textarea
                value={codes[selectedLanguage]}
                onChange={(e) => handleCodeChange(e.target.value)}
                spellCheck="false"
                autoCapitalize="off"
                autoComplete="off"
                className="w-full min-h-[420px] bg-transparent text-green-300 font-mono text-sm leading-7 outline-none resize-y"
                placeholder={`Write your ${currentLanguage?.name} solution here...`}
              />
            </div>

            {/* Custom Input */}
            <div className="p-5 border-t border-gray-100">
              <div className="flex items-center gap-2 mb-3">
                <BsTerminal className="text-green-600" size={18} />

                <h3 className="font-bold text-gray-800">
                  Custom Input
                </h3>
              </div>

              <textarea
                value={customInput}
                onChange={(e) => setCustomInput(e.target.value)}
                rows={4}
                spellCheck="false"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 text-sm font-mono text-gray-700 outline-none focus:border-green-500 resize-y"
                placeholder="Enter your input here..."
              />

              <p className="text-xs text-gray-400 mt-2">
                For Two Sum: first enter array size, then array elements, then target.
              </p>
            </div>

            {/* Run Code */}
            <div className="px-5 pb-3">
              <button
                type="button"
                onClick={handleRunCode}
                disabled={running || submitting}
                className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 disabled:bg-green-300 text-white py-3 rounded-xl font-bold transition"
              >
                {running ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Running Code...
                  </>
                ) : (
                  <>
                    <BsPlayFill size={20} />
                    Run Code
                  </>
                )}
              </button>
            </div>

            {/* Submit Solution */}
            <div className="px-5 pb-5">
              <button
                type="button"
                onClick={handleSubmitSolution}
                disabled={submitting || running}
                className="w-full flex items-center justify-center gap-2 bg-gray-900 hover:bg-black disabled:bg-gray-400 text-white py-3 rounded-xl font-bold transition"
              >
                {submitting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Submitting Solution...
                  </>
                ) : (
                  <>
                    <BsCloudUpload size={18} />
                    Submit Solution
                  </>
                )}
              </button>
            </div>

            {/* Output */}
            <div className="border-t border-gray-200">
              <div className="flex items-center justify-between px-5 py-4 bg-gray-50">
                <h3 className="font-bold text-gray-800 flex items-center gap-2">
                  <BsTerminal className="text-green-600" />
                  Output
                </h3>

                {runResult && (
                  <span
                    className={`text-xs font-bold ${
                      runResult.type === "success"
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {runResult.type === "success"
                      ? "Execution completed"
                      : "Execution error"}
                  </span>
                )}
              </div>

              <div className="p-5 bg-[#101a14] min-h-[120px]">
                {!runResult ? (
                  <p className="text-sm text-gray-400">
                    Run your code to see the output here.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {runResult.output && (
                      <pre className="text-sm text-green-300 font-mono whitespace-pre-wrap break-words">
                        {runResult.output}
                      </pre>
                    )}

                    {runResult.error && (
                      <pre className="text-sm text-red-400 font-mono whitespace-pre-wrap break-words">
                        {runResult.error}
                      </pre>
                    )}

                    {runResult.message && (
                      <p className="text-sm text-red-400">
                        {runResult.message}
                      </p>
                    )}

                    {!runResult.output &&
                      !runResult.error &&
                      !runResult.message && (
                        <p className="text-sm text-gray-400">
                          Program finished without producing output.
                        </p>
                      )}

                    {runResult.executionTime !== undefined &&
                      runResult.executionTime !== null && (
                        <p className="text-xs text-gray-400 border-t border-gray-700 pt-3">
                          Execution time: {runResult.executionTime}
                        </p>
                      )}
                  </div>
                )}
              </div>
            </div>

            {/* Submission Result */}
            {submissionResult && (
              <div className="p-5 border-t border-gray-200 bg-white">
                <div
                  className={`rounded-xl p-4 border ${
                    submissionResult.type === "success" &&
                    submissionResult.status === "Accepted"
                      ? "bg-green-50 border-green-200"
                      : "bg-red-50 border-red-200"
                  }`}
                >
                  <h3 className="font-bold text-gray-900 mb-2">
                    Submission Result
                  </h3>

                  {submissionResult.type === "success" ? (
                    <>
                      <p
                        className={`font-bold text-lg ${
                          submissionResult.status === "Accepted"
                            ? "text-green-700"
                            : "text-red-600"
                        }`}
                      >
                        {submissionResult.status}
                      </p>

                      <p className="text-sm text-gray-600 mt-2">
                        Test Cases Passed:{" "}
                        {submissionResult.passedTestCases}/
                        {submissionResult.totalTestCases}
                      </p>

                      <p className="text-sm text-gray-600 mt-1">
                        Execution Time:{" "}
                        {submissionResult.executionTime} seconds
                      </p>
                    </>
                  ) : (
                    <p className="text-sm text-red-600">
                      {submissionResult.message}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Footer */}
            <div className="p-4 bg-white border-t border-gray-100">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <BsCheckCircle className="text-green-600" />
                  Editor ready
                </div>

                <span className="text-xs font-semibold text-green-700">
                  {currentLanguage?.name}
                </span>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default DailyProblem;
