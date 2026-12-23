
import React, { useEffect, useMemo, useState, useCallback } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import {
  Search,
  Code2,
  ArrowRight,
  BookOpen,
  Filter,
  Loader2
} from "lucide-react";

import { ServerUrl } from "../config";

const DIFFICULTIES = ["All", "Easy", "Medium", "Hard"];

const DIFFICULTY_STYLES = {
  Easy: "bg-green-100 text-green-700",
  Medium: "bg-yellow-100 text-yellow-700",
  Hard: "bg-red-100 text-red-700"
};

const ProblemLibrary = () => {
  const navigate = useNavigate();

  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("All");
  const [error, setError] = useState("");

  // Fetch problems
  useEffect(() => {
    const controller = new AbortController();

    const fetchProblems = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await axios.get(
          `${ServerUrl}/api/daily-problem/library`,
          {
            withCredentials: true,
            signal: controller.signal,
            timeout: 30000
          }
        );

        if (!Array.isArray(response.data?.problems)) {
          throw new Error("Invalid problem library response.");
        }

        if (!controller.signal.aborted) {
          setProblems(response.data.problems);
        }

      } catch (err) {
        if (
          axios.isCancel(err) ||
          err.code === "ERR_CANCELED"
        ) {
          return;
        }

        console.error("Problem library error:", err);

        setError(
          err.response?.data?.message ||
          err.message ||
          "Unable to load problems. Please try again."
        );

      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchProblems();

    return () => controller.abort();
  }, []);

  // Search and difficulty filtering
  const filteredProblems = useMemo(() => {
    const searchTerm = search.trim().toLowerCase();

    return problems.filter((problem) => {
      const matchesSearch =
        !searchTerm ||
        (problem.title || "").toLowerCase().includes(searchTerm) ||
        problem.topics?.some((topic) =>
          topic.toLowerCase().includes(searchTerm)
        );

      const matchesDifficulty =
        difficulty === "All" ||
        problem.difficulty === difficulty;

      return matchesSearch && matchesDifficulty;
    });
  }, [problems, search, difficulty]);

  // Difficulty counts
  const counts = useMemo(() => {
    const result = {
      All: problems.length,
      Easy: 0,
      Medium: 0,
      Hard: 0
    };

    for (const problem of problems) {
      if (result[problem.difficulty] !== undefined) {
        result[problem.difficulty]++;
      }
    }

    return result;
  }, [problems]);

  // Open selected problem
  const openProblem = useCallback((slug) => {
    navigate(
      `/dashboard/daily-problem?slug=${encodeURIComponent(slug)}`
    );
  }, [navigate]);

  return (
    <div className="min-h-screen bg-[#f6faf7]">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-3 rounded-xl bg-green-100">
              <BookOpen className="text-green-700" size={25} />
            </div>

            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                Problem Library
              </h1>

              <p className="text-gray-500 text-sm">
                Practice coding problems and improve your DSA skills.
              </p>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {DIFFICULTIES.map((level) => (
            <button
              key={level}
              type="button"
              onClick={() => setDifficulty(level)}
              aria-pressed={difficulty === level}
              className={`text-left bg-white rounded-2xl p-5 border transition ${
                difficulty === level
                  ? "border-green-500 ring-2 ring-green-100"
                  : "border-gray-100 hover:border-green-300"
              }`}
            >
              <p className="text-sm text-gray-500">
                {level} Problems
              </p>

              <h2 className="text-3xl font-bold text-gray-900 mt-2">
                {counts[level]}
              </h2>
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="bg-white rounded-2xl border border-gray-100 p-4 mb-6">
          <div className="relative">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              size={20}
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search problems or topics..."
              className="w-full pl-12 pr-4 py-3 bg-gray-50 rounded-xl outline-none focus:ring-2 focus:ring-green-200"
            />
          </div>

          <div className="flex items-center gap-2 mt-4 text-sm text-gray-500">
            <Filter size={16} />
            Showing {filteredProblems.length} of {problems.length} problems
          </div>
        </div>

        {/* Problems */}
        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2
              className="animate-spin text-green-600"
              size={35}
            />
          </div>
        ) : error ? (
          <div className="bg-red-50 text-red-700 p-5 rounded-xl">
            {error}
          </div>
        ) : filteredProblems.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center">
            <Code2
              className="mx-auto text-gray-300 mb-3"
              size={40}
            />

            <h3 className="font-semibold text-gray-800">
              No problems found
            </h3>

            <p className="text-gray-500 text-sm mt-1">
              Try changing your search or difficulty filter.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredProblems.map((problem, index) => (
              <div
                key={problem._id}
                className="bg-white border border-gray-100 rounded-2xl p-5 hover:shadow-lg hover:border-green-200 transition"
              >
                <div className="flex justify-between items-start gap-3">
                  <span className="text-xs font-semibold text-gray-400">
                    PROBLEM #{index + 1}
                  </span>

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      DIFFICULTY_STYLES[problem.difficulty] ||
                      "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {problem.difficulty}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-gray-900 mt-4">
                  {problem.title}
                </h3>

                <div className="flex flex-wrap gap-2 mt-3">
                  {problem.topics?.slice(0, 3).map((topic) => (
                    <span
                      key={topic}
                      className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-lg"
                    >
                      {topic}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => openProblem(problem.slug)}
                  className="w-full mt-6 flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl transition"
                >
                  Solve Problem
                  <ArrowRight size={17} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProblemLibrary;
