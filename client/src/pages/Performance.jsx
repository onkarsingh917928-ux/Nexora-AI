
import React, {
  useEffect,
  useMemo,
  useState,
  useCallback,
  lazy,
  Suspense,
  memo
} from "react";

import axios from "axios";

import {
  BsGraphUpArrow,
  BsClipboardCheck,
  BsBullseye,
  BsTrophy,
  BsArrowUpRight,
  BsArrowDownRight,
  BsArrowClockwise
} from "react-icons/bs";

import { ServerUrl } from "../config";

// Load charts only when required
const PerformanceCharts = lazy(
  () => import("../components/PerformanceCharts")
);

// Memoized statistic card
const StatCard = memo(({ title, value, icon, description }) => (
  <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <h2 className="text-3xl font-bold text-gray-800 mt-2">
          {value}
        </h2>
      </div>

      <div className="w-12 h-12 rounded-xl bg-green-50 text-green-700 flex items-center justify-center text-xl">
        {icon}
      </div>
    </div>

    <p className="text-xs text-gray-400 mt-4">
      {description}
    </p>
  </div>
));

const Performance = () => {
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch performance data
  const fetchPerformance = useCallback(async (signal) => {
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

      const data =
        response.data?.interviews ||
        response.data?.data ||
        [];

      setInterviews(Array.isArray(data) ? data : []);

    } catch (err) {
      if (
        err.code === "ERR_CANCELED" ||
        axios.isCancel(err)
      ) {
        return;
      }

      console.error("Performance fetch error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to load performance data."
      );

    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, []);

  // Initial API request
  useEffect(() => {
    const controller = new AbortController();

    fetchPerformance(controller.signal);

    return () => controller.abort();
  }, [fetchPerformance]);

  // Refresh
  const handleRefresh = useCallback(() => {
    if (loading) return;

    fetchPerformance();
  }, [loading, fetchPerformance]);

  // Overall statistics
  const stats = useMemo(() => {
    const scores = interviews
      .map((item) => Number(item.totalScore))
      .filter(Number.isFinite);

    const total = interviews.length;

    const average = scores.length
      ? scores.reduce((sum, score) => sum + score, 0) / scores.length
      : 0;

    const best = scores.length
      ? Math.max(...scores)
      : 0;

    return {
      total,
      average: Number(average.toFixed(1)),
      best: Number(best.toFixed(1))
    };
  }, [interviews]);

  // Skill-wise average scores
  const skillData = useMemo(() => {
    const skillMap = new Map();

    interviews.forEach((interview) => {
      (interview.questions || []).forEach((question) => {
        (question.skillScores || []).forEach((skill) => {
          const name = skill.skill?.trim();
          const score = Number(skill.score);

          if (!name || !Number.isFinite(score)) return;

          const existing = skillMap.get(name) || {
            total: 0,
            count: 0
          };

          existing.total += score;
          existing.count += 1;

          skillMap.set(name, existing);
        });
      });
    });

    return Array.from(skillMap, ([skill, value]) => ({
      skill,
      score: Number(
        (value.total / value.count).toFixed(1)
      )
    })).sort((a, b) => b.score - a.score);

  }, [interviews]);

  const strongestSkill = skillData[0];
  const weakestSkill = skillData[skillData.length - 1];

  return (
    <div className="min-h-screen bg-[#f6faf7]">

      <div className="p-5 md:p-8 max-w-7xl mx-auto">

        {loading ? (
          <div className="flex items-center justify-center min-h-[70vh]">
            <div className="text-center">

              <div className="w-10 h-10 border-4 border-green-600 border-t-transparent rounded-full animate-spin mx-auto" />

              <p className="text-gray-500 mt-4">
                Loading your performance...
              </p>

            </div>
          </div>
        ) : (
          <>

            {/* PAGE HEADING */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">

              <div>

                <p className="text-sm text-green-700 font-semibold mb-2">
                  ANALYTICS & INSIGHTS
                </p>

                <h1 className="text-3xl font-bold text-gray-900">
                  Performance Overview
                </h1>

                <p className="text-gray-500 mt-2">
                  Track your interview progress and identify areas
                  where you can improve.
                </p>

              </div>

              <button
                type="button"
                onClick={handleRefresh}
                disabled={loading}
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 transition disabled:opacity-60"
              >

                <BsArrowClockwise
                  className={loading ? "animate-spin" : ""}
                />

                Refresh

              </button>

            </div>

            {/* ERROR */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl mb-6 flex items-center justify-between gap-3">

                <p>{error}</p>

                <button
                  type="button"
                  onClick={handleRefresh}
                  className="font-semibold underline"
                >
                  Retry
                </button>

              </div>
            )}

            {/* STATISTICS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

              <StatCard
                title="Total Interviews"
                value={stats.total}
                icon={<BsClipboardCheck />}
                description="Your completed practice interviews"
              />

              <StatCard
                title="Average Score"
                value={`${stats.average}/10`}
                icon={<BsBullseye />}
                description="Average score across interviews"
              />

              <StatCard
                title="Best Score"
                value={`${stats.best}/10`}
                icon={<BsTrophy />}
                description="Your highest interview score"
              />

              <StatCard
                title="Skills Evaluated"
                value={skillData.length}
                icon={<BsGraphUpArrow />}
                description="Different skills evaluated by AI"
              />

            </div>

            {/* EMPTY STATE */}
            {interviews.length === 0 ? (

              <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center">

                <div className="w-16 h-16 rounded-2xl bg-green-50 text-green-700 flex items-center justify-center text-3xl mx-auto mb-4">
                  <BsGraphUpArrow />
                </div>

                <h2 className="text-xl font-bold text-gray-800">
                  No performance data yet
                </h2>

                <p className="text-gray-500 mt-2 max-w-md mx-auto">
                  Complete your first AI interview to see your
                  performance charts and skill analysis here.
                </p>

              </div>

            ) : (

              <>

                {/* LAZY-LOADED CHARTS */}
                <Suspense
                  fallback={
                    <div className="bg-white rounded-2xl p-8 mb-6 text-center text-gray-500">
                      Loading performance charts...
                    </div>
                  }
                >

                  <PerformanceCharts
                    interviews={interviews}
                    skillData={skillData}
                  />

                </Suspense>

                {/* SKILL INSIGHTS */}
                <div className="bg-white rounded-2xl border border-gray-100 p-5 md:p-6 shadow-sm mb-6">

                  <h2 className="text-lg font-bold text-gray-800">
                    Skill Insights
                  </h2>

                  <p className="text-sm text-gray-500 mt-1 mb-6">
                    Understand your current strengths
                  </p>

                  {skillData.length === 0 ? (

                    <p className="text-sm text-gray-500 py-6">
                      Complete interviews with skill evaluations
                      to unlock these insights.
                    </p>

                  ) : (

                    <div className="grid sm:grid-cols-2 gap-5">

                      <div className="p-4 bg-green-50 rounded-xl">

                        <div className="flex items-center gap-2 text-green-700 mb-2">
                          <BsArrowUpRight />

                          <span className="text-sm font-semibold">
                            Strongest Skill
                          </span>
                        </div>

                        <h3 className="text-lg font-bold text-gray-800">
                          {strongestSkill.skill}
                        </h3>

                        <p className="text-sm text-green-700 mt-1">
                          Average: {strongestSkill.score}/10
                        </p>

                      </div>

                      <div className="p-4 bg-orange-50 rounded-xl">

                        <div className="flex items-center gap-2 text-orange-700 mb-2">
                          <BsArrowDownRight />

                          <span className="text-sm font-semibold">
                            Needs Improvement
                          </span>
                        </div>

                        <h3 className="text-lg font-bold text-gray-800">
                          {weakestSkill.skill}
                        </h3>

                        <p className="text-sm text-orange-700 mt-1">
                          Average: {weakestSkill.score}/10
                        </p>

                      </div>

                    </div>

                  )}

                </div>

                {/* DETAILED SKILL SCORES */}
                <div className="bg-white rounded-2xl border border-gray-100 p-5 md:p-6 shadow-sm">

                  <h2 className="text-lg font-bold text-gray-800">
                    Detailed Skill Scores
                  </h2>

                  <p className="text-sm text-gray-500 mt-1 mb-6">
                    Your average score in each evaluated skill
                  </p>

                  {skillData.length === 0 ? (

                    <p className="text-gray-500 text-sm">
                      No skill scores available.
                    </p>

                  ) : (

                    <div className="space-y-5">

                      {skillData.map((item) => (

                        <div key={item.skill}>

                          <div className="flex items-center justify-between mb-2">

                            <span className="text-sm font-medium text-gray-700">
                              {item.skill}
                            </span>

                            <span className="text-sm font-bold text-green-700">
                              {item.score}/10
                            </span>

                          </div>

                          <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">

                            <div
                              className="h-full bg-green-600 rounded-full transition-all duration-500"
                              style={{
                                width: `${Math.min(
                                  100,
                                  Math.max(0, item.score * 10)
                                )}%`
                              }}
                            />

                          </div>

                        </div>

                      ))}

                    </div>

                  )}

                </div>

              </>

            )}

          </>
        )}

      </div>

    </div>
  );
};

export default Performance;
