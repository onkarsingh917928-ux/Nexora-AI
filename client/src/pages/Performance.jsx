
import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar
} from "recharts";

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

const Performance = () => {
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchPerformance = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        `${ServerUrl}/api/interview/history`,
        { withCredentials: true }
      );

      const data =
        response.data.interviews ||
        response.data.data ||
        [];

      setInterviews(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Performance fetch error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to load performance data."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPerformance();
  }, []);

  // Overall statistics
  const stats = useMemo(() => {
    const total = interviews.length;

    const average =
      total > 0
        ? interviews.reduce(
            (sum, item) => sum + Number(item.totalScore || 0),
            0
          ) / total
        : 0;

    const best =
      total > 0
        ? Math.max(
            ...interviews.map((item) =>
              Number(item.totalScore || 0)
            )
          )
        : 0;

    return {
      total,
      average: Number(average.toFixed(1)),
      best: Number(best.toFixed(1))
    };
  }, [interviews]);

  // Score trend
  const scoreTrend = useMemo(() => {
    return [...interviews]
      .sort(
        (a, b) =>
          new Date(a.createdAt) - new Date(b.createdAt)
      )
      .map((item, index) => ({
        name: `Interview ${index + 1}`,
        score: Number(item.totalScore || 0),
        date: item.createdAt
          ? new Date(item.createdAt).toLocaleDateString()
          : "Unknown"
      }));
  }, [interviews]);

  // Skill-wise average scores
  const skillData = useMemo(() => {
    const skillMap = {};

    interviews.forEach((interview) => {
      (interview.questions || []).forEach((question) => {
        (question.skillScores || []).forEach((skill) => {
          if (!skill.skill) return;

          const name = skill.skill.trim();

          if (!skillMap[name]) {
            skillMap[name] = {
              total: 0,
              count: 0
            };
          }

          skillMap[name].total += Number(skill.score || 0);
          skillMap[name].count += 1;
        });
      });
    });

    return Object.entries(skillMap)
      .map(([skill, value]) => ({
        skill,
        score: Number(
          (value.total / value.count).toFixed(1)
        )
      }))
      .sort((a, b) => b.score - a.score);
  }, [interviews]);

  const strongestSkill = skillData[0];
  const weakestSkill = skillData[skillData.length - 1];

  const StatCard = ({ title, value, icon, description }) => (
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
  );

  return (
    <div className="min-h-screen bg-[#f6faf7]">
      <div className="p-5 md:p-8 max-w-7xl mx-auto">

        {/* Loading */}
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
            {/* Page heading */}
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
                onClick={fetchPerformance}
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 transition"
              >
                <BsArrowClockwise />
                Refresh
              </button>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl mb-6 flex items-center justify-between gap-3">
                <p>{error}</p>

                <button
                  onClick={fetchPerformance}
                  className="font-semibold underline"
                >
                  Retry
                </button>
              </div>
            )}

            {/* Statistics */}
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
                {/* Score trend */}
                <div className="bg-white rounded-2xl border border-gray-100 p-5 md:p-6 shadow-sm mb-6">
                  <div className="mb-6">
                    <h2 className="text-lg font-bold text-gray-800">
                      Interview Score Trend
                    </h2>

                    <p className="text-sm text-gray-500 mt-1">
                      Your scores across completed interviews
                    </p>
                  </div>

                  <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={scoreTrend}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                        <YAxis domain={[0, 10]} tick={{ fontSize: 12 }} />

                        <Tooltip
                          formatter={(value) => [`${value}/10`, "Score"]}
                          labelFormatter={(label, payload) =>
                            payload?.[0]?.payload?.date || label
                          }
                        />

                        <Line
                          type="monotone"
                          dataKey="score"
                          stroke="#16a34a"
                          strokeWidth={3}
                          dot={{ r: 5, fill: "#16a34a" }}
                          activeDot={{ r: 7 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Skill analysis */}
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
                  <div className="xl:col-span-2 bg-white rounded-2xl border border-gray-100 p-5 md:p-6 shadow-sm">
                    <h2 className="text-lg font-bold text-gray-800">
                      Skill Analysis
                    </h2>

                    <p className="text-sm text-gray-500 mt-1 mb-6">
                      Average AI evaluation scores for each skill
                    </p>

                    {skillData.length === 0 ? (
                      <p className="text-gray-500 py-10 text-center">
                        No skill evaluation data available yet.
                      </p>
                    ) : (
                      <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart
                            data={skillData}
                            layout="vertical"
                            margin={{
                              top: 5,
                              right: 20,
                              left: 20,
                              bottom: 5
                            }}
                          >
                            <CartesianGrid
                              strokeDasharray="3 3"
                              horizontal={false}
                            />

                            <XAxis type="number" domain={[0, 10]} />

                            <YAxis
                              type="category"
                              dataKey="skill"
                              width={110}
                              tick={{ fontSize: 11 }}
                            />

                            <Tooltip
                              formatter={(value) => [
                                `${value}/10`,
                                "Average Score"
                              ]}
                            />

                            <Bar
                              dataKey="score"
                              fill="#16a34a"
                              radius={[0, 8, 8, 0]}
                              barSize={22}
                            />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    )}
                  </div>

                  {/* Skill insights */}
                  <div className="bg-white rounded-2xl border border-gray-100 p-5 md:p-6 shadow-sm">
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
                      <div className="space-y-5">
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
                </div>

                {/* Detailed skill scores */}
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
