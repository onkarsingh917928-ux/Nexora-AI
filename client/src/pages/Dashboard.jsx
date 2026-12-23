
import React, {
  useEffect,
  useMemo,
  useState,
  useCallback
} from "react";

import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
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
  BsMicFill,
  BsFileEarmarkPerson,
  BsArrowRight,
  BsStars,
  BsClockHistory,
  BsGraphUp,
  BsCalendarCheck,
  BsArrowUpRight
} from "react-icons/bs";

import StatsCards from "../components/dashboard/StatsCards";
import { ServerUrl } from "../config";

const Dashboard = () => {
  const userData = useSelector((state) => state.user.userData);

  const firstName = userData?.name?.split(" ")[0] || "there";

  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch interview history
  const fetchInterviews = useCallback(async (signal) => {
    try {
      setLoading(true);
      setError("");

      const res = await axios.get(
        `${ServerUrl}/api/interview/history`,
        {
          withCredentials: true,
          signal
        }
      );

      if (res.data.success === false) {
        throw new Error("Unable to load interview history");
      }

      setInterviews(res.data.interviews || []);

    } catch (err) {
      if (err.code === "ERR_CANCELED") return;

      console.error("Dashboard history error:", err);

      setError("Unable to load interview analytics.");

    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    fetchInterviews(controller.signal);

    return () => controller.abort();
  }, [fetchInterviews]);

  // Performance graph data
  const performanceData = useMemo(() => {
    return [...interviews]
      .filter((item) =>
        Number.isFinite(Number(item.totalScore))
      )
      .sort(
        (a, b) =>
          new Date(a.createdAt) - new Date(b.createdAt)
      )
      .slice(-8)
      .map((item, index) => ({
        name: `Session ${index + 1}`,
        score: Number(item.totalScore.toFixed(1))
      }));
  }, [interviews]);

  // Activity graph: last 7 days
  const activityData = useMemo(() => {
    const counts = new Map();

    interviews.forEach((item) => {
      const date = new Date(item.createdAt);

      if (Number.isNaN(date.getTime())) return;

      const key = [
        date.getFullYear(),
        date.getMonth(),
        date.getDate()
      ].join("-");

      counts.set(key, (counts.get(key) || 0) + 1);
    });

    const days = [];

    for (let i = 6; i >= 0; i--) {
      const date = new Date();

      date.setHours(0, 0, 0, 0);
      date.setDate(date.getDate() - i);

      const key = [
        date.getFullYear(),
        date.getMonth(),
        date.getDate()
      ].join("-");

      days.push({
        day: date.toLocaleDateString("en-IN", {
          weekday: "short"
        }),
        interviews: counts.get(key) || 0
      });
    }

    return days;
  }, [interviews]);

  // Average score
  const averageScore = useMemo(() => {
    const scoredInterviews = interviews.filter((item) =>
      Number.isFinite(Number(item.totalScore))
    );

    if (!scoredInterviews.length) return "0.0";

    const total = scoredInterviews.reduce(
      (sum, item) => sum + Number(item.totalScore),
      0
    );

    return (total / scoredInterviews.length).toFixed(1);
  }, [interviews]);

  // Recent interviews
  const recentInterviews = useMemo(
    () => interviews.slice(0, 4),
    [interviews]
  );

  const weeklyTotal = useMemo(
    () =>
      activityData.reduce(
        (sum, item) => sum + item.interviews,
        0
      ),
    [activityData]
  );

  return (
    <div className="p-5 md:p-8 max-w-[1600px] mx-auto">

      {/* Welcome Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-green-800 via-green-700 to-emerald-500 rounded-3xl p-7 md:p-10 text-white mb-8 shadow-lg shadow-green-900/10">

        <div className="relative z-10 max-w-2xl">

          <div className="inline-flex items-center gap-2 bg-white/15 px-3 py-1.5 rounded-full text-xs font-semibold mb-5">
            <BsStars />
            AI-powered interview preparation
          </div>

          <h1 className="text-3xl md:text-4xl font-extrabold mb-3">
            Welcome back, {firstName}!
          </h1>

          <p className="text-green-50 text-sm md:text-base leading-relaxed mb-7">
            Every interview makes you better.
            Track your progress, practice consistently
            and build confidence with Nexora AI.
          </p>

          <Link
            to="/dashboard/interview"
            className="inline-flex items-center gap-3 bg-white text-green-800 px-6 py-3.5 rounded-xl font-bold hover:bg-green-50 transition"
          >
            <BsMicFill />
            Start New Interview
            <BsArrowRight />
          </Link>

        </div>

        <div className="absolute -right-12 -bottom-24 w-80 h-80 rounded-full border-[40px] border-white/10" />

        <div className="absolute right-28 -top-24 w-48 h-48 rounded-full bg-white/10 blur-2xl" />

      </section>

      {/* Overview */}
      <section className="mb-9">

        <div className="mb-5">
          <h2 className="text-xl font-bold text-gray-900">
            Your Overview
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Track your interview preparation progress.
          </p>
        </div>

        <StatsCards interviews={interviews} />

      </section>

      {/* Analytics Heading */}
      <section className="mb-5">

        <h2 className="text-xl font-bold text-gray-900">
          Performance Analytics
        </h2>

        <p className="text-sm text-gray-500 mt-1">
          Understand your progress through real interview data.
        </p>

      </section>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-100 text-red-600 rounded-xl p-4 mb-5 text-sm">

          {error}

          <button
            type="button"
            onClick={() => fetchInterviews()}
            className="ml-2 font-bold underline"
          >
            Try again
          </button>

        </div>
      )}

      {/* Analytics Cards */}
      <section className="grid grid-cols-1 xl:grid-cols-3 gap-5 mb-9">

        {/* Performance Line Graph */}
        <div className="xl:col-span-2 bg-white border border-gray-100 rounded-2xl p-5 md:p-6 shadow-sm">

          <div className="flex items-center justify-between mb-6">

            <div>
              <h3 className="font-bold text-gray-900">
                Performance Trend
              </h3>

              <p className="text-xs text-gray-400 mt-1">
                Your latest interview scores
              </p>
            </div>

            <div className="w-10 h-10 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
              <BsGraphUp size={20} />
            </div>

          </div>

          {loading ? (
            <div className="h-[260px] flex items-center justify-center text-gray-400 text-sm">
              Loading performance data...
            </div>
          ) : performanceData.length === 0 ? (
            <div className="h-[260px] flex flex-col items-center justify-center text-center">

              <BsGraphUp className="text-3xl text-green-300 mb-3" />

              <p className="font-semibold text-gray-700">
                No performance data yet
              </p>

              <p className="text-xs text-gray-400 mt-1">
                Complete an interview to see your graph.
              </p>

            </div>
          ) : (
            <>
              <div className="mb-3">

                <span className="text-3xl font-extrabold text-gray-900">
                  {averageScore}
                </span>

                <span className="text-sm text-gray-400 ml-2">
                  Average score / 10
                </span>

              </div>

              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={performanceData}>

                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#edf2ee"
                  />

                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />

                  <YAxis
                    domain={[0, 10]}
                    tick={{ fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />

                  <Tooltip />

                  <Line
                    type="monotone"
                    dataKey="score"
                    stroke="#16a34a"
                    strokeWidth={3}
                    dot={{
                      r: 4,
                      fill: "#16a34a",
                      strokeWidth: 2,
                      stroke: "#fff"
                    }}
                    activeDot={{ r: 7 }}
                  />

                </LineChart>
              </ResponsiveContainer>
            </>
          )}

        </div>

        {/* Activity Bar Graph */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 md:p-6 shadow-sm">

          <div className="flex items-center justify-between mb-6">

            <div>
              <h3 className="font-bold text-gray-900">
                Interview Activity
              </h3>

              <p className="text-xs text-gray-400 mt-1">
                Last 7 days
              </p>
            </div>

            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <BsCalendarCheck size={20} />
            </div>

          </div>

          {loading ? (
            <div className="h-[260px] flex items-center justify-center text-gray-400 text-sm">
              Loading activity...
            </div>
          ) : (
            <>
              <div className="mb-3">

                <span className="text-3xl font-extrabold text-gray-900">
                  {weeklyTotal}
                </span>

                <span className="text-sm text-gray-400 ml-2">
                  Sessions this week
                </span>

              </div>

              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={activityData}>

                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#edf2ee"
                  />

                  <XAxis
                    dataKey="day"
                    tick={{ fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />

                  <YAxis
                    allowDecimals={false}
                    tick={{ fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />

                  <Tooltip />

                  <Bar
                    dataKey="interviews"
                    fill="#10b981"
                    radius={[6, 6, 0, 0]}
                    barSize={25}
                  />

                </BarChart>
              </ResponsiveContainer>
            </>
          )}

        </div>

      </section>

      {/* Quick Actions */}
      <section className="mb-9">

        <h2 className="text-xl font-bold text-gray-900 mb-5">
          Quick Actions
        </h2>

        <div className="grid md:grid-cols-2 gap-5">

          <Link
            to="/dashboard/interview"
            className="group bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-green-200 transition"
          >

            <div className="w-12 h-12 bg-green-50 text-green-600 rounded-xl flex items-center justify-center mb-5">
              <BsMicFill size={23} />
            </div>

            <h3 className="text-lg font-bold text-gray-900 mb-2">
              AI Mock Interview
            </h3>

            <p className="text-sm text-gray-500 leading-relaxed mb-5">
              Practice technical and behavioral interviews
              with your AI interviewer.
            </p>

            <span className="text-sm font-semibold text-green-700 inline-flex items-center gap-2">
              Start practicing
              <BsArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition" />
            </span>

          </Link>

          <Link
            to="/dashboard/resume"
            className="group bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-blue-200 transition"
          >

            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-5">
              <BsFileEarmarkPerson size={23} />
            </div>

            <h3 className="text-lg font-bold text-gray-900 mb-2">
              Resume Analyzer
            </h3>

            <p className="text-sm text-gray-500 leading-relaxed mb-5">
              Get AI-powered feedback on your resume
              and discover areas to improve.
            </p>

            <span className="text-sm font-semibold text-blue-700 inline-flex items-center gap-2">
              Explore analyzer
              <BsArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition" />
            </span>

          </Link>

        </div>

      </section>

      {/* Recent Interviews */}
      <section className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">

        <div className="flex items-center justify-between mb-5">

          <div>
            <h2 className="text-lg font-bold text-gray-900">
              Recent Interviews
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Your latest practice sessions.
            </p>
          </div>

          <Link
            to="/dashboard/history"
            className="text-sm font-semibold text-green-700 hover:text-green-800 flex items-center gap-2"
          >
            View all
            <BsArrowRight />
          </Link>

        </div>

        {loading ? (
          <p className="text-center py-10 text-sm text-gray-400">
            Loading interviews...
          </p>
        ) : recentInterviews.length === 0 ? (
          <div className="text-center py-10">

            <div className="w-14 h-14 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <BsClockHistory size={25} />
            </div>

            <h3 className="font-bold text-gray-800">
              No interview history yet
            </h3>

            <p className="text-sm text-gray-400 mt-2">
              Complete your first interview to see it here.
            </p>

            <Link
              to="/dashboard/interview"
              className="inline-flex items-center gap-2 mt-5 bg-green-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-green-700 transition"
            >
              Start Interview
              <BsArrowRight />
            </Link>

          </div>
        ) : (
          <div className="space-y-3">

            {recentInterviews.map((item) => (
              <div
                key={item._id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl border border-gray-100 hover:bg-green-50/40 transition"
              >

                <div>
                  <h3 className="font-bold text-gray-800">
                    {item.role}
                  </h3>

                  <p className="text-xs text-gray-400 mt-1">
                    {item.difficulty} · {item.mode} ·{" "}
                    {new Date(item.createdAt).toLocaleDateString("en-IN")}
                  </p>
                </div>

                <div className="flex items-center gap-4">

                  <span className="text-sm text-gray-500">
                    {item.questions?.length || 0} Questions
                  </span>

                  <span className="bg-green-50 text-green-700 px-3 py-1.5 rounded-lg text-sm font-bold">
                    {Number(item.totalScore || 0).toFixed(1)}/10
                  </span>

                </div>

              </div>
            ))}

          </div>
        )}

      </section>

      {/* Footer */}
      <footer className="text-center text-xs text-gray-400 py-8">
        © 2026 Nexora AI. All rights reserved.
      </footer>

    </div>
  );
};

export default Dashboard;
