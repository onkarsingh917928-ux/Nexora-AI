
import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

import {
  BsMicFill,
  BsFileEarmarkPerson,
  BsCodeSlash,
  BsGraphUpArrow,
  BsArrowRight,
  BsCheckCircleFill,
  BsStars,
  BsPlayCircle,
  BsLightningChargeFill,
  BsBullseye,
  BsBook
} from "react-icons/bs";

const features = [
  {
    icon: BsMicFill,
    title: "AI Mock Interviews",
    description:
      "Practice realistic interviews with AI-powered questions and personalized feedback.",
    color: "bg-green-100 text-green-700"
  },
  {
    icon: BsFileEarmarkPerson,
    title: "Resume Analyzer",
    description:
      "Analyze your resume, identify weak areas, and get suggestions to improve it.",
    color: "bg-blue-100 text-blue-700"
  },
  {
    icon: BsCodeSlash,
    title: "DSA Practice",
    description:
      "Strengthen your coding skills with daily challenges and a curated problem library.",
    color: "bg-purple-100 text-purple-700"
  },
  {
    icon: BsGraphUpArrow,
    title: "Performance Tracking",
    description:
      "Track your progress, understand your strengths, and improve consistently.",
    color: "bg-orange-100 text-orange-700"
  },
  {
    icon: BsBook,
    title: "Core CS Preparation",
    description:
      "Prepare important computer science subjects for technical interviews.",
    color: "bg-pink-100 text-pink-700"
  },
  {
    icon: BsBullseye,
    title: "Personalized Improvement",
    description:
      "Get actionable recommendations based on your interview performance.",
    color: "bg-teal-100 text-teal-700"
  }
];

const steps = [
  {
    number: "01",
    title: "Create Your Account",
    description:
      "Get started with InterviewIQ.AI and set your placement preparation goals."
  },
  {
    number: "02",
    title: "Practice & Learn",
    description:
      "Take AI mock interviews, solve coding problems, and improve your knowledge."
  },
  {
    number: "03",
    title: "Track Your Progress",
    description:
      "Review your performance and work on areas that need improvement."
  }
];

const Home = () => {
  return (
    <div className="min-h-screen overflow-hidden bg-white text-gray-900">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#f0fdf4] via-white to-[#dcfce7]">

        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -right-20 -top-20 h-80 w-80 animate-pulse rounded-full bg-green-300/20 blur-3xl" />

          <div className="absolute -bottom-32 -left-20 h-80 w-80 animate-pulse rounded-full bg-emerald-300/20 blur-3xl" />

          <div className="absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage:
                "radial-gradient(#166534 1px, transparent 1px)",
              backgroundSize: "28px 28px"
            }}
          />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-2">

          {/* LEFT CONTENT */}
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-green-100 bg-white/80 px-3.5 py-2 text-xs font-medium text-green-700 shadow-sm">
             <BsStars className="text-green-500" />
              Your AI-powered placement companion
             </div>

       <h1 className="max-w-xl text-[2rem] font-semibold leading-[1.2] tracking-tight text-slate-800 sm:text-[2.6rem] lg:text-[3.2rem]">
        Prepare Smarter.
        <span className="mt-1.5 block bg-gradient-to-r from-green-600 to-emerald-500 bg-clip-text text-transparent">
                Interview Better.
         </span>
       <span className="mt-1.5 block font-medium text-slate-700">
                Get Placed.
         </span>
           </h1>

            <p className="mt-5 max-w-lg text-sm leading-7 text-gray-600 md:text-base">
              Your journey to a successful placement starts here. Practice
              AI-powered mock interviews, improve your resume, solve coding
              problems, and track your progress — all in one platform.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/auth"
                className="group inline-flex items-center justify-center gap-3 rounded-xl bg-green-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-green-200 transition hover:-translate-y-1 hover:bg-green-700 hover:shadow-xl"
              >
                Get Started Free
                <BsArrowRight className="transition group-hover:translate-x-1" />
              </Link>

              <a
                href="#features"
                className="inline-flex items-center justify-center gap-3 rounded-xl border border-gray-200 bg-white px-6 py-3.5 text-sm font-bold text-gray-700 transition hover:border-green-300 hover:bg-green-50"
              >
                <BsPlayCircle className="text-green-600" />
                Explore Features
              </a>
            </div>

            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-xs font-medium text-gray-500 sm:text-sm">
              <span className="flex items-center gap-2">
                <BsCheckCircleFill className="text-green-600" />
                AI-powered preparation
              </span>

              <span className="flex items-center gap-2">
                <BsCheckCircleFill className="text-green-600" />
                Personalized feedback
              </span>
            </div>
          </div>

          {/* RIGHT DASHBOARD PREVIEW */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-lg">
            <div className="absolute inset-8 rounded-full bg-green-300/30 blur-3xl" />

            <div className="relative rounded-[1.8rem] border border-green-100 bg-white/90 p-4 shadow-2xl shadow-green-900/10 backdrop-blur-xl sm:p-5">

              <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-green-600">
                    InterviewIQ.AI
                  </p>

                  <h3 className="mt-1 text-base font-bold text-gray-900">
                    Your Preparation Hub
                  </h3>
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-100 text-green-700">
                  <BsLightningChargeFill size={21} />
                </div>
              </div>

              <div className="mt-5 rounded-2xl bg-gradient-to-r from-green-700 to-emerald-500 p-5 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-green-100">
                      Ready to improve?
                    </p>

                    <h3 className="mt-1 text-lg font-bold">
                      Start Practicing
                    </h3>
                  </div>

                  <BsMicFill size={29} />
                </div>

                <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/20">
                  <div className="h-full w-3/4 rounded-full bg-white" />
                </div>

                <p className="mt-2 text-[11px] text-green-100">
                  Your preparation journey starts today.
                </p>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-gray-100 bg-white p-3.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                    <BsMicFill size={19} />
                  </div>

                  <h4 className="mt-3 text-sm font-bold text-gray-900">
                    Mock Interviews
                  </h4>

                  <p className="mt-1 text-xs text-gray-500">
                    Practice with AI
                  </p>
                </div>

                <div className="rounded-xl border border-gray-100 bg-white p-3.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-purple-50 text-purple-600">
                    <BsCodeSlash size={19} />
                  </div>

                  <h4 className="mt-3 text-sm font-bold text-gray-900">
                    DSA Practice
                  </h4>

                  <p className="mt-1 text-xs text-gray-500">
                    Improve coding skills
                  </p>
                </div>

                <div className="rounded-xl border border-gray-100 bg-white p-3.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-50 text-orange-600">
                    <BsFileEarmarkPerson size={19} />
                  </div>

                  <h4 className="mt-3 text-sm font-bold text-gray-900">
                    Resume Review
                  </h4>

                  <p className="mt-1 text-xs text-gray-500">
                    Improve your profile
                  </p>
                </div>

                <div className="rounded-xl border border-gray-100 bg-white p-3.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-green-50 text-green-600">
                    <BsGraphUpArrow size={19} />
                  </div>

                  <h4 className="mt-3 text-sm font-bold text-gray-900">
                    Analytics
                  </h4>

                  <p className="mt-1 text-xs text-gray-500">
                    Track your growth
                  </p>
                </div>
              </div>
            </div>

            {/* FLOATING BADGE */}
            <div className="absolute -left-5 top-24 hidden animate-bounce rounded-xl border border-green-100 bg-white p-3 shadow-xl sm:block">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-green-100 text-green-700">
                  <BsStars size={18} />
                </div>

                <div>
                  <p className="text-xs font-bold text-gray-900">
                    AI Feedback
                  </p>

                  <p className="text-[11px] text-gray-500">
                    Learn and improve
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section id="features" className="bg-white px-5 py-16 md:px-8 md:py-20">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-green-600">
              Everything in one place
            </span>

            <h2 className="mt-3 text-2xl font-extrabold text-gray-900 sm:text-3xl md:text-4xl">
              Everything You Need to
              <span className="text-green-600"> Get Placement Ready</span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-500 md:text-base">
              Build confidence, sharpen your technical skills, and prepare for
              every stage of your placement journey.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-green-200 hover:shadow-xl hover:shadow-green-900/5"
                >
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${feature.color} transition group-hover:scale-110`}>
                    <Icon size={22} />
                  </div>

                  <h3 className="mt-5 text-base font-bold text-gray-900">
                    {feature.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-gray-500">
                    {feature.description}
                  </p>

                  <div className="mt-4 flex items-center gap-2 text-xs font-bold text-green-700">
                    Explore platform
                    <BsArrowRight className="transition group-hover:translate-x-1" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-[#f5fbf6] px-5 py-16 md:px-8 md:py-20">
        <div className="mx-auto max-w-7xl">

          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-green-600">
              Simple process
            </span>

            <h2 className="mt-3 text-2xl font-extrabold text-gray-900 sm:text-3xl md:text-4xl">
              Your Journey Starts Here
            </h2>

            <p className="mt-3 text-sm text-gray-500 md:text-base">
              Three simple steps to make your preparation more effective.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className="relative rounded-2xl border border-green-100 bg-white p-7 shadow-sm"
              >
                <span className="text-4xl font-black text-green-100">
                  {step.number}
                </span>

                <h3 className="mt-4 text-lg font-bold text-gray-900">
                  {step.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  {step.description}
                </p>

                {index !== steps.length - 1 && (
                  <BsArrowRight className="absolute -right-6 top-1/2 hidden text-2xl text-green-400 md:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="px-5 py-16 md:px-8 md:py-20">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[1.8rem] bg-gradient-to-r from-green-800 via-green-700 to-emerald-600 px-6 py-14 text-center shadow-2xl shadow-green-900/10 md:px-16 md:py-16">

          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

          <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-emerald-300/20 blur-3xl" />

          <div className="relative">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 text-white">
              <BsStars size={24} />
            </div>

            <h2 className="mx-auto mt-5 max-w-3xl text-2xl font-extrabold leading-tight text-white sm:text-3xl md:text-4xl">
              Your Dream Placement Is Worth Preparing For.
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-green-100 md:text-base">
              Take control of your preparation. Build skills, practice with
              AI, and move one step closer to your career goals.
            </p>

            <Link
              to="/auth"
              className="mt-7 inline-flex items-center gap-3 rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-green-800 shadow-lg transition hover:-translate-y-1 hover:bg-green-50"
            >
              Start Your Journey
              <BsArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-gray-100 bg-white px-5 py-8 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 md:flex-row">

          <div className="text-center md:text-left">
            <h3 className="text-lg font-extrabold text-green-700">
              InterviewIQ.AI
            </h3>

            <p className="mt-1 text-xs text-gray-500">
              Practice smarter. Prepare better. Achieve more.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-xs font-medium text-gray-500">
            <a href="#features" className="transition hover:text-green-700">
              Features
            </a>

            <Link to="/auth" className="transition hover:text-green-700">
              Sign In
            </Link>

            <Link to="/auth" className="transition hover:text-green-700">
              Get Started
            </Link>
          </div>
        </div>

        <div className="mx-auto mt-7 max-w-7xl border-t border-gray-100 pt-5 text-center text-xs text-gray-400">
          © {new Date().getFullYear()} InterviewIQ.AI. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Home;
