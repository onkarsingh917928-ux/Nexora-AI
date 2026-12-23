
import React, { useCallback, useEffect, useRef, useState } from "react";
import axios from "axios";
import { motion } from "motion/react";

import {
  BsStars,
  BsBullseye,
  BsCheckCircleFill,
  BsBook,
  BsArrowRight,
  BsArrowClockwise
} from "react-icons/bs";

import { ServerUrl } from "../config";

const getProgressWidth = (score) => {
  const value = Number(score) || 0;
  return `${Math.max(0, Math.min(10, value)) * 10}%`;
};

const ImprovementPlan = () => {
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const mountedRef = useRef(false);
  const controllerRef = useRef(null);
  const requestIdRef = useRef(0);

  const fetchPlan = useCallback(async () => {
    // Cancel previous request if refresh is clicked again.
    controllerRef.current?.abort();

    const controller = new AbortController();
    controllerRef.current = controller;

    const requestId = ++requestIdRef.current;

    try {
      setLoading(true);
      setError("");

      const { data } = await axios.get(
        `${ServerUrl}/api/interview/improvement-plan`,
        {
          withCredentials: true,
          signal: controller.signal,
          timeout: 30000
        }
      );

      if (!mountedRef.current || requestId !== requestIdRef.current) {
        return;
      }

      if (data.success && data.hasData) {
        setPlan(data.plan);
      } else {
        setPlan(null);
      }
    } catch (err) {
      if (
        axios.isCancel(err) ||
        err.code === "ERR_CANCELED" ||
        !mountedRef.current ||
        requestId !== requestIdRef.current
      ) {
        return;
      }

      setError(
        err.response?.data?.message ||
        (err.code === "ECONNABORTED"
          ? "Request timed out. Please try again."
          : "Unable to load your improvement plan.")
      );
    } finally {
      if (mountedRef.current && requestId === requestIdRef.current) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    fetchPlan();

    return () => {
      mountedRef.current = false;
      controllerRef.current?.abort();
    };
  }, [fetchPlan]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f6faf7]">
        <div className="text-center">
          <BsStars className="text-4xl text-green-600 animate-pulse mx-auto mb-4" />
          <p className="text-gray-600 font-medium">
            AI is analysing your interview performance...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#f6faf7] flex items-center justify-center p-6">
        <div className="bg-white rounded-2xl p-8 text-center shadow-sm max-w-md w-full">
          <p className="text-red-600 mb-5">{error}</p>

          <button
            onClick={fetchPlan}
            disabled={loading}
            className="bg-green-600 text-white px-6 py-3 rounded-xl disabled:opacity-60"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!plan) {
    return (
      <div className="min-h-screen bg-[#f6faf7] flex items-center justify-center p-6">
        <div className="bg-white rounded-2xl p-8 text-center shadow-sm max-w-md w-full">
          <BsStars className="text-5xl text-green-600 mx-auto mb-4" />

          <h2 className="text-xl font-bold text-gray-800 mb-2">
            No Improvement Plan Yet
          </h2>

          <p className="text-gray-500">
            Complete an interview to receive personalized AI suggestions.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f6faf7] p-5 md:p-8">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-green-700 mb-2">
              <BsStars />
              <span className="font-semibold text-sm">
                AI CAREER COACH
              </span>
            </div>

            <h1 className="text-3xl font-bold text-gray-900">
              Your Improvement Plan
            </h1>

            <p className="text-gray-500 mt-2">
              Personalized recommendations based on your interview history.
            </p>
          </div>

          <button
            onClick={fetchPlan}
            disabled={loading}
            className="flex items-center justify-center gap-2 bg-white border border-green-200 text-green-700 px-5 py-3 rounded-xl hover:bg-green-50 transition disabled:opacity-60"
          >
            <BsArrowClockwise className={loading ? "animate-spin" : ""} />
            Refresh Plan
          </button>
        </div>

        {/* AI Summary */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-green-700 to-emerald-500 rounded-3xl p-7 md:p-9 text-white mb-7 shadow-lg"
        >
          <div className="flex items-center gap-2 mb-4">
            <BsStars className="text-xl" />
            <span className="font-semibold">
              YOUR PERFORMANCE INSIGHT
            </span>
          </div>

          <p className="text-lg md:text-xl leading-relaxed">
            {plan.summary}
          </p>
        </motion.div>

        {/* Strengths */}
        <section className="bg-white rounded-2xl p-6 shadow-sm mb-7">
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2 mb-5">
            <BsCheckCircleFill className="text-green-600" />
            Your Strengths
          </h2>

          <div className="grid md:grid-cols-2 gap-4">
            {plan.strengths?.map((strength, index) => (
              <div
                key={index}
                className="flex gap-3 bg-green-50 border border-green-100 rounded-xl p-4"
              >
                <BsCheckCircleFill className="text-green-600 mt-1 shrink-0" />
                <p className="text-gray-700">{strength}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Focus Areas */}
        <section className="bg-white rounded-2xl p-6 shadow-sm mb-7">
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2 mb-5">
            <BsBullseye className="text-orange-500" />
            Areas to Improve
          </h2>

          <div className="grid md:grid-cols-2 gap-5">
            {plan.focusAreas?.map((area, index) => (
              <div
                key={index}
                className="border border-gray-100 rounded-xl p-5"
              >
                <div className="flex items-center justify-between gap-3 mb-3">
                  <h3 className="font-bold text-gray-800">
                    {area.skill}
                  </h3>

                  <span className="text-sm font-bold text-orange-600 bg-orange-50 px-3 py-1 rounded-lg">
                    {area.currentScore}/10
                  </span>
                </div>

                <div className="w-full h-2 bg-gray-100 rounded-full mb-4">
                  <div
                    className="h-2 bg-orange-400 rounded-full"
                    style={{ width: getProgressWidth(area.currentScore) }}
                  />
                </div>

                <p className="text-sm text-gray-500 mb-3">
                  {area.reason}
                </p>

                <div className="bg-green-50 rounded-xl p-3">
                  <p className="text-xs font-bold text-green-700 mb-1">
                    RECOMMENDATION
                  </p>

                  <p className="text-sm text-gray-700">
                    {area.recommendation}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Practice Topics */}
        <section className="bg-white rounded-2xl p-6 shadow-sm mb-7">
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2 mb-5">
            <BsBook className="text-green-600" />
            Recommended Practice Topics
          </h2>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
            {plan.practiceTopics?.map((topic, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl border border-gray-100"
              >
                <span className="w-8 h-8 rounded-lg bg-green-100 text-green-700 flex items-center justify-center font-bold">
                  {index + 1}
                </span>

                <p className="text-sm font-medium text-gray-700">
                  {topic}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Action Plan */}
        <section className="bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 mb-6">
            Your Action Plan
          </h2>

          <div className="space-y-5">
            {plan.actionPlan?.map((step, index) => (
              <div key={index} className="flex gap-4">
                <div className="w-10 h-10 shrink-0 rounded-full bg-green-100 text-green-700 flex items-center justify-center font-bold">
                  {step.step || index + 1}
                </div>

                <div className="flex-1 border-b border-gray-100 pb-5">
                  <h3 className="font-bold text-gray-800 mb-1">
                    {step.title}
                  </h3>

                  <p className="text-sm text-gray-500 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <BsArrowRight className="text-green-600 mt-3 shrink-0" />
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
};

export default ImprovementPlan;
