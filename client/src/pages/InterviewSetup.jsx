
import React, { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";

import {
  BsMic,
  BsKeyboard,
  BsClock,
  BsBriefcase,
  BsStars,
  BsArrowRight
} from "react-icons/bs";

const ROLES = [
  "MERN Stack Developer",
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "Java Developer",
  "Software Engineer",
  "Data Analyst"
];

const DIFFICULTIES = [
  "Beginner",
  "Intermediate",
  "Advanced"
];

const DURATIONS = [
  { label: "15 Minutes", value: "15" },
  { label: "30 Minutes", value: "30" },
  { label: "45 Minutes", value: "45" }
];

const InterviewSetup = () => {
  const navigate = useNavigate();

  const [role, setRole] = useState("MERN Stack Developer");
  const [difficulty, setDifficulty] = useState("Intermediate");
  const [duration, setDuration] = useState("30");
  const [mode, setMode] = useState("text");
  const [starting, setStarting] = useState(false);

  const handleStart = useCallback(() => {
    if (starting) return;

    setStarting(true);

    navigate("/dashboard/interview/session", {
      state: {
        role,
        difficulty,
        duration: Number(duration),
        mode
      }
    });
  }, [navigate, role, difficulty, duration, mode, starting]);

  return (
    <div className="min-h-screen bg-[#f6faf7] p-5 md:p-10">
      <div className="max-w-4xl mx-auto">

        <button
          type="button"
          onClick={() => navigate("/dashboard")}
          className="text-sm text-green-700 font-semibold mb-7 hover:underline"
        >
          ← Back to Dashboard
        </button>

        <div className="text-center mb-10">
          <div className="inline-flex p-4 rounded-2xl bg-green-100 text-green-700 mb-4">
            <BsStars size={30} />
          </div>

          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">
            Setup Your Interview
          </h1>

          <p className="text-gray-500 mt-3">
            Customize your mock interview and get ready to practice.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white border border-gray-100 rounded-3xl p-6 md:p-9 shadow-sm space-y-8"
        >

          {/* Job Role */}
          <div>
            <label className="flex items-center gap-2 font-bold text-gray-800 mb-3">
              <BsBriefcase className="text-green-600" />
              Select Job Role
            </label>

            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              disabled={starting}
              className="w-full border border-gray-200 rounded-xl px-4 py-3.5 outline-none focus:border-green-500 focus:ring-4 focus:ring-green-50 bg-white disabled:opacity-60"
            >
              {ROLES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          {/* Difficulty */}
          <div>
            <label className="font-bold text-gray-800 mb-3 block">
              Select Difficulty
            </label>

            <div className="grid grid-cols-3 gap-3">
              {DIFFICULTIES.map((item) => (
                <button
                  key={item}
                  type="button"
                  disabled={starting}
                  onClick={() => setDifficulty(item)}
                  aria-pressed={difficulty === item}
                  className={`py-3 px-2 rounded-xl border text-sm font-semibold transition ${
                    difficulty === item
                      ? "bg-green-600 text-white border-green-600"
                      : "border-gray-200 text-gray-600 hover:border-green-400"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Duration */}
          <div>
            <label className="flex items-center gap-2 font-bold text-gray-800 mb-3">
              <BsClock className="text-green-600" />
              Interview Duration
            </label>

            <div className="grid grid-cols-3 gap-3">
              {DURATIONS.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  disabled={starting}
                  onClick={() => setDuration(item.value)}
                  aria-pressed={duration === item.value}
                  className={`py-3 px-2 rounded-xl border text-sm font-semibold transition ${
                    duration === item.value
                      ? "bg-green-600 text-white border-green-600"
                      : "border-gray-200 text-gray-600 hover:border-green-400"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Interview Mode */}
          <div>
            <label className="font-bold text-gray-800 mb-3 block">
              Interview Mode
            </label>

            <div className="grid sm:grid-cols-2 gap-4">

              <button
                type="button"
                disabled={starting}
                onClick={() => setMode("text")}
                aria-pressed={mode === "text"}
                className={`p-5 rounded-2xl border text-left transition ${
                  mode === "text"
                    ? "border-green-500 bg-green-50"
                    : "border-gray-200 hover:border-green-300"
                }`}
              >
                <BsKeyboard
                  size={25}
                  className="text-green-600 mb-3"
                />

                <h3 className="font-bold text-gray-900">
                  Text Interview
                </h3>

                <p className="text-xs text-gray-500 mt-2">
                  Answer questions by typing your responses.
                </p>
              </button>

              <button
                type="button"
                disabled={starting}
                onClick={() => setMode("voice")}
                aria-pressed={mode === "voice"}
                className={`p-5 rounded-2xl border text-left transition ${
                  mode === "voice"
                    ? "border-green-500 bg-green-50"
                    : "border-gray-200 hover:border-green-300"
                }`}
              >
                <BsMic
                  size={25}
                  className="text-green-600 mb-3"
                />

                <h3 className="font-bold text-gray-900">
                  Voice Interview
                </h3>

                <p className="text-xs text-gray-500 mt-2">
                  Practice answering questions aloud.
                </p>
              </button>

            </div>
          </div>

          {/* Start Button */}
          <button
            type="button"
            onClick={handleStart}
            disabled={starting}
            className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-green-600 to-emerald-500 text-white py-4 rounded-xl font-bold shadow-lg shadow-green-600/20 hover:scale-[1.01] transition disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            {starting ? "Starting Interview..." : "Start Interview"}
            <BsArrowRight />
          </button>

        </motion.div>
      </div>
    </div>
  );
};

export default InterviewSetup;
