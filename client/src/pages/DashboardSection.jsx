
import React, {
  useCallback,
  useEffect,
  useMemo,
  useState
} from "react";

import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

import ResumeAnalyzer from "../components/dashboard/ResumeAnalyzer";
import { ServerUrl } from "../config";
import {
  BsMic,
  BsClockHistory,
  BsFileEarmarkPerson,
  BsGraphUp,
  BsCalendar3,
  BsAward,
  BsArrowRepeat,
  BsSearch,
  BsEye,
  BsX,
  BsCheckCircle,
  BsLightbulb
} from "react-icons/bs";

// Static section configuration
const SECTIONS = {
  "/dashboard/interview": {
    title: "Start Interview",
    description:
      "Practice your interview skills with AI-powered mock interviews.",
    icon: BsMic,
    status: "Start your AI-powered mock interview."
  },

  "/dashboard/history": {
    title: "Interview History",
    description:
      "Review your previous interview sessions and feedback.",
    icon: BsClockHistory
  },

  "/dashboard/resume": {
    title: "Resume Analyzer",
    description: "Get helpful feedback to improve your resume.",
    icon: BsFileEarmarkPerson
  },

  "/dashboard/performance": {
    title: "Performance",
    description:
      "Track your progress and identify areas to improve.",
    icon: BsGraphUp,
    status:
      "Performance analytics will appear after your interview sessions."
  }
};

// Static formatting helper
const formatDate = (date) => {
  if (!date) return "Date unavailable";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Date unavailable";
  }

  return parsedDate.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
};

const formatScore = (score) => {
  const value = Number(score || 0);
  return (Number.isFinite(value) ? value : 0).toFixed(1);
};

const DashboardSection = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const currentPath = location.pathname;
  const section = SECTIONS[currentPath];

  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("All");
  const [sortBy, setSortBy] = useState("newest");

  const [selectedInterview, setSelectedInterview] = useState(null);

  // Fetch interview history
  const fetchHistory = useCallback(async (signal) => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        `${ServerUrl}/api/interview/history`,
        {
          withCredentials: true,
          signal,
          timeout: 30000
        }
      );

      if (signal?.aborted) return;

      if (!response.data.success) {
        throw new Error(
          response.data.message ||
          "Unable to fetch interview history."
        );
      }

      setInterviews(response.data.interviews || []);
    } catch (err) {
      if (
        signal?.aborted ||
        axios.isCancel(err) ||
        err.code === "ERR_CANCELED"
      ) {
        return;
      }

      console.error("Interview history error:", err);

      setError(
        err.response?.data?.message ||
        err.message ||
        "Unable to load interview history."
      );
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, []);

  // Fetch only on history route
  useEffect(() => {
    if (currentPath !== "/dashboard/history") {
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    fetchHistory(controller.signal);

    return () => {
      controller.abort();
    };
  }, [currentPath, fetchHistory]);

  // Clear selected interview when route changes
  useEffect(() => {
    setSelectedInterview(null);
  }, [currentPath]);

  // Stable navigation handlers
  const handleBackToInterview = useCallback(() => {
    navigate("/dashboard/interview");
  }, [navigate]);

  const handleCloseDetails = useCallback(() => {
    setSelectedInterview(null);
  }, []);

  const handleClearFilters = useCallback(() => {
    setSearch("");
    setDifficulty("All");
    setSortBy("newest");
  }, []);

  const handleRetry = useCallback(() => {
    fetchHistory();
  }, [fetchHistory]);

  // Filter and sort interviews
  const filteredInterviews = useMemo(() => {
    let result = interviews;

    const term = search.trim().toLowerCase();

    if (term) {
      result = result.filter((item) =>
        (item.role || "").toLowerCase().includes(term)
      );
    }

    if (difficulty !== "All") {
      result = result.filter(
        (item) =>
          (item.difficulty || "").toLowerCase() ===
          difficulty.toLowerCase()
      );
    }

    // Copy before sorting to avoid mutating source state
    result = [...result];

    if (sortBy === "newest") {
      result.sort(
        (a, b) =>
          new Date(b.createdAt || 0).getTime() -
          new Date(a.createdAt || 0).getTime()
      );
    } else if (sortBy === "oldest") {
      result.sort(
        (a, b) =>
          new Date(a.createdAt || 0).getTime() -
          new Date(b.createdAt || 0).getTime()
      );
    } else if (sortBy === "highest") {
      result.sort(
        (a, b) =>
          Number(b.totalScore || 0) -
          Number(a.totalScore || 0)
      );
    } else if (sortBy === "lowest") {
      result.sort(
        (a, b) =>
          Number(a.totalScore || 0) -
          Number(b.totalScore || 0)
      );
    }

    return result;
  }, [interviews, search, difficulty, sortBy]);

  // Average score calculation
  const averageScore = useMemo(() => {
    if (!interviews.length) return "0.0";

    const total = interviews.reduce((sum, item) => {
      const score = Number(item.totalScore || 0);

      return sum + (Number.isFinite(score) ? score : 0);
    }, 0);

    return (total / interviews.length).toFixed(1);
  }, [interviews]);

  // Interview details modal
  const renderDetails = () => {
    if (!selectedInterview) return null;

    const interview = selectedInterview;

    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 md:p-6"
        onClick={handleCloseDetails}
      >
        <div
          className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-[#f6faf7] shadow-2xl"
          onClick={(event) => event.stopPropagation()}
        >
          <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-white p-5 md:p-6">
            <div>
              <p className="text-xs font-bold uppercase text-green-600">
                Interview Details
              </p>

              <h2 className="mt-1 text-xl font-bold text-gray-900">
                {interview.role}
              </h2>
            </div>

            <button
              onClick={handleCloseDetails}
              className="rounded-xl bg-gray-100 p-3 text-gray-600 hover:bg-gray-200"
              aria-label="Close details"
            >
              <BsX size={22} />
            </button>
          </div>

          <div className="space-y-5 p-5 md:p-7">
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              <div className="rounded-2xl bg-white p-4">
                <p className="text-xs text-gray-400">
                  Average Score
                </p>

                <p className="mt-2 text-2xl font-bold text-green-700">
                  {formatScore(interview.totalScore)}/10
                </p>
              </div>

              <div className="rounded-2xl bg-white p-4">
                <p className="text-xs text-gray-400">
                  Questions
                </p>

                <p className="mt-2 text-2xl font-bold text-gray-900">
                  {interview.questions?.length || 0}
                </p>
              </div>

              <div className="rounded-2xl bg-white p-4">
                <p className="text-xs text-gray-400">
                  Difficulty
                </p>

                <p className="mt-2 text-lg font-bold capitalize text-gray-900">
                  {interview.difficulty || "N/A"}
                </p>
              </div>

              <div className="rounded-2xl bg-white p-4">
                <p className="text-xs text-gray-400">
                  Date
                </p>

                <p className="mt-2 text-sm font-bold text-gray-900">
                  {formatDate(interview.createdAt)}
                </p>
              </div>
            </div>

            <div>
              <h3 className="mb-4 text-lg font-bold text-gray-900">
                Question-by-Question Feedback
              </h3>

              {interview.questions?.length > 0 ? (
                <div className="space-y-5">
                  {interview.questions.map((item, index) => (
                    <article
                      key={item._id || index}
                      className="rounded-2xl border border-gray-100 bg-white p-5"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-xs font-bold uppercase text-green-600">
                            Question {index + 1}
                          </p>

                          <h4 className="mt-2 font-bold leading-relaxed text-gray-900">
                            {item.question}
                          </h4>
                        </div>

                        <span className="shrink-0 rounded-xl bg-green-50 px-3 py-2 font-bold text-green-700">
                          {formatScore(item.score)}/10
                        </span>
                      </div>

                      <div className="mt-5">
                        <p className="mb-2 text-sm font-semibold text-gray-700">
                          Your Answer
                        </p>

                        <p className="whitespace-pre-wrap text-sm leading-relaxed text-gray-600">
                          {item.answer || "No answer available."}
                        </p>
                      </div>

                      <div className="mt-5 rounded-xl bg-green-50 p-4">
                        <p className="text-sm font-bold text-green-700">
                          AI Feedback
                        </p>

                        <p className="mt-2 text-sm leading-relaxed text-gray-600">
                          {item.feedback || "No feedback available."}
                        </p>
                      </div>

                      {item.strengths?.length > 0 && (
                        <div className="mt-5">
                          <h5 className="mb-2 font-bold text-green-700">
                            <BsCheckCircle className="mr-2 inline" />
                            Strengths
                          </h5>

                          {item.strengths.map((strength, i) => (
                            <p
                              key={i}
                              className="mb-1 text-sm text-gray-600"
                            >
                              • {strength}
                            </p>
                          ))}
                        </div>
                      )}

                      {item.improvements?.length > 0 && (
                        <div className="mt-4">
                          <h5 className="mb-2 font-bold text-orange-600">
                            <BsLightbulb className="mr-2 inline" />
                            Areas to Improve
                          </h5>

                          {item.improvements.map((improvement, i) => (
                            <p
                              key={i}
                              className="mb-1 text-sm text-gray-600"
                            >
                              • {improvement}
                            </p>
                          ))}
                        </div>
                      )}

                      {item.skillScores?.length > 0 && (
                        <div className="mt-5 border-t border-gray-100 pt-5">
                          <h5 className="mb-4 font-bold text-gray-900">
                            Skill-wise Performance
                          </h5>

                          <div className="space-y-4">
                            {item.skillScores.map((skill, i) => {
                              const rawScore = Number(skill.score) || 0;

                              const score = Math.max(
                                0,
                                Math.min(10, rawScore)
                              );

                              return (
                                <div key={i}>
                                  <div className="mb-2 flex justify-between text-sm">
                                    <span className="font-semibold text-gray-700">
                                      {skill.skill}
                                    </span>

                                    <span className="font-bold text-green-700">
                                      {score}/10
                                    </span>
                                  </div>

                                  <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                                    <div
                                      className="h-full rounded-full bg-green-500"
                                      style={{
                                        width: `${score * 10}%`
                                      }}
                                    />
                                  </div>

                                  {skill.feedback && (
                                    <p className="mt-2 text-sm text-gray-500">
                                      {skill.feedback}
                                    </p>
                                  )}

                                  {skill.improvement && (
                                    <p className="mt-1 text-sm text-orange-600">
                                      Improve: {skill.improvement}
                                    </p>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {item.idealAnswer && (
                        <div className="mt-5 rounded-xl bg-gray-50 p-4">
                          <h5 className="mb-2 font-bold text-gray-800">
                            Example of a Strong Answer
                          </h5>

                          <p className="whitespace-pre-wrap text-sm leading-relaxed text-gray-600">
                            {item.idealAnswer}
                          </p>
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl bg-white p-8 text-center text-sm text-gray-500">
                  No question details were included in this interview record.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Interview history section
  const renderInterviewHistory = () => {
    if (loading) {
      return (
        <div className="rounded-3xl border border-gray-100 bg-white p-12 text-center shadow-sm">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-green-100 border-t-green-600" />

          <p className="mt-5 text-gray-500">
            Loading your interview history...
          </p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="rounded-3xl border border-red-100 bg-white p-8 text-center shadow-sm">
          <p className="mb-5 text-red-600">{error}</p>

          <button
            onClick={handleRetry}
            className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-5 py-3 font-semibold text-white hover:bg-green-700"
          >
            <BsArrowRepeat />
            Try Again
          </button>
        </div>
      );
    }

    if (interviews.length === 0) {
      return (
        <div className="rounded-3xl border border-gray-100 bg-white p-10 text-center shadow-sm md:p-12">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50 text-green-600">
            <BsClockHistory size={30} />
          </div>

          <h2 className="mb-2 text-xl font-bold text-gray-900">
            No Interviews Yet
          </h2>

          <p className="mx-auto max-w-md text-sm text-gray-500">
            Your completed AI mock interviews will appear here.
            Start your first interview to build your history.
          </p>

          <button
            onClick={handleBackToInterview}
            className="mt-6 rounded-xl bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700"
          >
            Start Interview
          </button>
        </div>
      );
    }

    return (
      <div className="space-y-6">
        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-gray-100 bg-white p-5">
            <p className="text-sm text-gray-500">
              Total Interviews
            </p>

            <h2 className="mt-2 text-3xl font-bold text-gray-900">
              {interviews.length}
            </h2>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5">
            <p className="text-sm text-gray-500">
              Average Performance
            </p>

            <h2 className="mt-2 text-3xl font-bold text-green-700">
              {averageScore}/10
            </h2>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5">
            <p className="text-sm text-gray-500">
              Filtered Results
            </p>

            <h2 className="mt-2 text-3xl font-bold text-gray-900">
              {filteredInterviews.length}
            </h2>
          </div>
        </div>

        {/* Filters */}
        <div className="rounded-2xl border border-gray-100 bg-white p-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="relative">
              <BsSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search by job role..."
                className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
              />
            </div>

            <select
              value={difficulty}
              onChange={(event) => setDifficulty(event.target.value)}
              className="rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-green-500"
            >
              <option value="All">All Difficulties</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>

            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              className="rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-green-500"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="highest">Highest Score</option>
              <option value="lowest">Lowest Score</option>
            </select>
          </div>
        </div>

        {/* History Heading */}
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900">
            Your Previous Interviews
          </h2>

          <span className="text-sm font-semibold text-green-700">
            {filteredInterviews.length} Sessions
          </span>
        </div>

        {/* Empty Filter Results */}
        {filteredInterviews.length === 0 ? (
          <div className="rounded-2xl border border-gray-100 bg-white p-10 text-center">
            <BsSearch className="mx-auto text-3xl text-gray-300" />

            <p className="mt-3 font-semibold text-gray-700">
              No matching interviews found
            </p>

            <button
              onClick={handleClearFilters}
              className="mt-4 font-semibold text-green-700 hover:underline"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {filteredInterviews.map((interview) => (
              <article
                key={interview._id}
                className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-600">
                    <BsMic size={22} />
                  </div>

                  <span className="rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold capitalize text-green-700">
                    {interview.status || "Completed"}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold text-gray-900">
                  {interview.role}
                </h3>

                <p className="mt-1 text-sm capitalize text-gray-500">
                  {interview.difficulty} Level
                </p>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-gray-50 p-3">
                    <div className="flex items-center gap-2 text-xs text-gray-400">
                      <BsAward />
                      Average Score
                    </div>

                    <p className="mt-2 text-xl font-bold text-green-700">
                      {formatScore(interview.totalScore)}/10
                    </p>
                  </div>

                  <div className="rounded-xl bg-gray-50 p-3">
                    <div className="flex items-center gap-2 text-xs text-gray-400">
                      <BsClockHistory />
                      Questions
                    </div>

                    <p className="mt-2 text-xl font-bold text-gray-900">
                      {interview.questions?.length || 0}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-gray-100 pt-4">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <BsCalendar3 className="text-green-600" />
                    {formatDate(interview.createdAt)}
                  </div>

                  <span className="text-xs capitalize text-gray-500">
                    {interview.mode || "text"} mode
                  </span>
                </div>

                <button
                  onClick={() => setSelectedInterview(interview)}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 py-3 font-semibold text-white transition hover:bg-green-700"
                >
                  <BsEye />
                  View Details
                </button>
              </article>
            ))}
          </div>
        )}
      </div>
    );
  };

  if (!section) return null;

  const Icon = section.icon;

  return (
    <div className="p-5 md:p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-extrabold text-gray-900 md:text-3xl">
          {section.title}
        </h1>

        <p className="mt-2 text-gray-500">
          {section.description}
        </p>
      </div>

      {currentPath === "/dashboard/history" ? (
        renderInterviewHistory()
      ) : currentPath === "/dashboard/resume" ? (
        <ResumeAnalyzer />
      ) : (
        <div className="rounded-3xl border border-gray-100 bg-white p-8 text-center shadow-sm md:p-12">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50 text-green-600">
            <Icon size={30} />
          </div>

          <h2 className="mb-2 text-xl font-bold text-gray-900">
            {section.title}
          </h2>

          <p className="mx-auto max-w-md text-sm text-gray-500">
            {section.status}
          </p>

          {currentPath === "/dashboard/interview" && (
            <button
              onClick={handleBackToInterview}
              className="mt-6 rounded-xl bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700"
            >
              Open Interview Setup
            </button>
          )}
        </div>
      )}

      {renderDetails()}
    </div>
  );
};

export default DashboardSection;
