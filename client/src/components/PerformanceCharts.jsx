
import React, { useMemo, memo } from "react";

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

const PerformanceCharts = ({ interviews, skillData }) => {

  // Score trend
  const scoreTrend = useMemo(() => {
    return [...interviews]
      .sort(
        (a, b) =>
          new Date(a.createdAt).getTime() -
          new Date(b.createdAt).getTime()
      )
      .map((item, index) => ({
        name: `Interview ${index + 1}`,
        score: Number(item.totalScore) || 0,
        date: item.createdAt
          ? new Date(item.createdAt).toLocaleDateString()
          : "Unknown"
      }));
  }, [interviews]);

  return (
    <>

      {/* SCORE TREND */}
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

              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
              />

              <XAxis
                dataKey="name"
                tick={{ fontSize: 12 }}
              />

              <YAxis
                domain={[0, 10]}
                tick={{ fontSize: 12 }}
              />

              <Tooltip
                formatter={(value) => [
                  `${value}/10`,
                  "Score"
                ]}
                labelFormatter={(label, payload) =>
                  payload?.[0]?.payload?.date || label
                }
              />

              <Line
                type="monotone"
                dataKey="score"
                stroke="#16a34a"
                strokeWidth={3}
                dot={{
                  r: 5,
                  fill: "#16a34a"
                }}
                activeDot={{ r: 7 }}
              />

            </LineChart>

          </ResponsiveContainer>

        </div>

      </div>

      {/* SKILL ANALYSIS */}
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

                  <XAxis
                    type="number"
                    domain={[0, 10]}
                  />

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

      </div>

    </>
  );
};

export default memo(PerformanceCharts);
