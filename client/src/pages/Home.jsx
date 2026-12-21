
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
    color: "bg-emerald-50 text-emerald-600"
  },
  {
    icon: BsFileEarmarkPerson,
    title: "Resume Analyzer",
    description:
      "Analyze your resume, identify weak areas, and get suggestions to improve it.",
    color: "bg-blue-50 text-blue-600"
  },
  {
    icon: BsCodeSlash,
    title: "DSA Practice",
    description:
      "Strengthen your coding skills with daily challenges and a curated problem library.",
    color: "bg-violet-50 text-violet-600"
  },
  {
    icon: BsGraphUpArrow,
    title: "Performance Tracking",
    description:
      "Track your progress, understand your strengths, and improve consistently.",
    color: "bg-orange-50 text-orange-600"
  },
  {
    icon: BsBook,
    title: "Core CS Preparation",
    description:
      "Prepare important computer science subjects for technical interviews.",
    color: "bg-pink-50 text-pink-600"
  },
  {
    icon: BsBullseye,
    title: "Personalized Improvement",
    description:
      "Get actionable recommendations based on your interview performance.",
    color: "bg-teal-50 text-teal-600"
  }
];

const steps = [
  {
    number: "01",
    title: "Create Your Account",
    description:
      "Get started with Nexora AI and set your placement preparation goals."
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

const BrandLogo = ({ footer = false }) => (
  <Link to="/" className="inline-flex items-center gap-3 group">
    <div className={`relative flex items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 via-green-500 to-teal-600 shadow-lg shadow-emerald-900/10 transition group-hover:scale-105 ${
      footer ? "h-11 w-11" : "h-12 w-12"
    }`}>
      <span className="text-2xl font-black tracking-tighter text-white">
        N
      </span>
      <BsStars className="absolute -right-1 -top-1 rounded-full bg-white p-0.5 text-emerald-500" size={15} />
    </div>

    <div className="text-left">
      <h2 className={`font-extrabold tracking-tight ${
        footer ? "text-xl" : "text-2xl"
      } text-gray-900`}>
        Nexora <span className="text-emerald-600">AI</span>
      </h2>
      <p className="text-[9px] font-semibold uppercase tracking-[2px] text-gray-400">
        Intelligence. Innovation.
      </p>
    </div>
  </Link>
);

const Home = () => {
  return (
    <div className="min-h-screen overflow-hidden bg-white text-gray-900">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden bg-[#07110E] text-white">

        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-emerald-500/15 blur-[100px]" />
          <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-teal-500/10 blur-[100px]" />

          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                "radial-gradient(#6ee7b7 1px, transparent 1px)",
              backgroundSize: "30px 30px"
            }}
          />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-2">

          {/* LEFT CONTENT */}
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-xs font-semibold text-emerald-300">
              <BsStars />
              Your AI-powered placement companion
            </div>

            <h1 className="max-w-2xl text-[2.5rem] font-bold leading-[1.15] tracking-tight sm:text-5xl lg:text-[3.8rem]">
              Prepare Smarter.
              <span className="mt-2 block bg-gradient-to-r from-emerald-300 via-green-400 to-teal-300 bg-clip-text text-transparent">
                Interview Better.
              </span>
              <span className="mt-2 block text-white">
                Get Placed.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-sm leading-8 text-gray-400 md:text-base">
              Your journey to a successful placement starts here. Practice
              AI-powered mock interviews, improve your resume, solve coding
              problems, and track your progress — all in one platform.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/auth"
                className="group inline-flex items-center justify-center gap-3 rounded-xl bg-emerald-500 px-7 py-4 text-sm font-bold text-[#07110E] shadow-lg shadow-emerald-500/20 transition hover:-translate-y-1 hover:bg-emerald-400"
              >
                Get Started Free
                <BsArrowRight className="transition group-hover:translate-x-1" />
              </Link>

              <a
                href="#features"
                className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/15 bg-white/5 px-7 py-4 text-sm font-bold text-white transition hover:border-emerald-400/50 hover:bg-emerald-400/10"
              >
                <BsPlayCircle className="text-emerald-400" />
                Explore Features
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-xs font-medium text-gray-400 sm:text-sm">
              <span className="flex items-center gap-2">
                <BsCheckCircleFill className="text-emerald-400" />
                AI-powered preparation
              </span>

              <span className="flex items-center gap-2">
                <BsCheckCircleFill className="text-emerald-400" />
                Personalized feedback
              </span>
            </div>
          </div>

          {/* DASHBOARD PREVIEW */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-lg">

            <div className="absolute inset-8 rounded-full bg-emerald-400/20 blur-[90px]" />

            <div className="relative rounded-[2rem] border border-white/10 bg-[#101C17]/95 p-5 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-6">

              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600">
                    <span className="text-xl font-black text-white">N</span>
                  </div>

                  <div>
                    <p className="text-xs font-bold tracking-wide text-emerald-400">
                      NEXORA AI
                    </p>
                    <h3 className="mt-1 text-base font-bold text-white">
                      Your Preparation Hub
                    </h3>
                  </div>
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-400">
                  <BsLightningChargeFill size={21} />
                </div>
              </div>

              <div className="mt-5 rounded-2xl border border-emerald-400/20 bg-gradient-to-r from-emerald-700 to-teal-600 p-5 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-emerald-100">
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

                <p className="mt-2 text-[11px] text-emerald-100">
                  Your preparation journey starts today.
                </p>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                {[
                  {
                    icon: BsMicFill,
                    title: "Mock Interviews",
                    desc: "Practice with AI",
                    color: "text-emerald-400"
                  },
                  {
                    icon: BsCodeSlash,
                    title: "DSA Practice",
                    desc: "Improve coding skills",
                    color: "text-violet-400"
                  },
                  {
                    icon: BsFileEarmarkPerson,
                    title: "Resume Review",
                    desc: "Improve your profile",
                    color: "text-orange-400"
                  },
                  {
                    icon: BsGraphUpArrow,
                    title: "Analytics",
                    desc: "Track your growth",
                    color: "text-teal-400"
                  }
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="rounded-xl border border-white/10 bg-white/[0.035] p-3.5 transition hover:border-emerald-400/30 hover:bg-white/[0.06]"
                    >
                      <Icon size={20} className={item.color} />

                      <h4 className="mt-3 text-sm font-bold text-white">
                        {item.title}
                      </h4>

                      <p className="mt-1 text-xs text-gray-400">
                        {item.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* FLOATING BADGE */}
            <div className="absolute -left-5 top-24 hidden rounded-xl border border-emerald-400/20 bg-[#14231B] p-3 shadow-xl sm:block">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-400/10 text-emerald-400">
                  <BsStars size={18} />
                </div>

                <div>
                  <p className="text-xs font-bold text-white">
                    AI Feedback
                  </p>
                  <p className="text-[11px] text-gray-400">
                    Learn and improve
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section id="features" className="bg-white px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[3px] text-emerald-600">
              Everything in one place
            </span>

            <h2 className="mt-4 text-2xl font-extrabold text-gray-900 sm:text-3xl md:text-4xl">
              Everything You Need to
              <span className="text-emerald-600"> Get Placement Ready</span>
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
                  className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-900/5"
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

                  <div className="mt-4 flex items-center gap-2 text-xs font-bold text-emerald-700">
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
      <section className="bg-[#F5FAF7] px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl">

          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-[3px] text-emerald-600">
              Simple process
            </span>

            <h2 className="mt-4 text-2xl font-extrabold text-gray-900 sm:text-3xl md:text-4xl">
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
                className="relative rounded-2xl border border-emerald-100 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="text-4xl font-black text-emerald-100">
                  {step.number}
                </span>

                <h3 className="mt-4 text-lg font-bold text-gray-900">
                  {step.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  {step.description}
                </p>

                {index !== steps.length - 1 && (
                  <BsArrowRight className="absolute -right-6 top-1/2 hidden text-2xl text-emerald-400 md:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="bg-white px-5 py-16 md:px-8 md:py-24">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#07110E] px-6 py-14 text-center shadow-2xl shadow-emerald-900/10 md:px-16 md:py-20">

          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-emerald-500/20 blur-[90px]" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-teal-500/15 blur-[90px]" />

          <div className="relative">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-400/20 bg-emerald-400/10 text-emerald-400">
              <BsStars size={25} />
            </div>

            <h2 className="mx-auto mt-6 max-w-3xl text-2xl font-extrabold leading-tight text-white sm:text-3xl md:text-4xl">
              Your Dream Placement Is Worth Preparing For.
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-400 md:text-base">
              Take control of your preparation. Build skills, practice with
              AI, and move one step closer to your career goals.
            </p>

            <Link
              to="/auth"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-emerald-500 px-7 py-4 text-sm font-bold text-[#07110E] shadow-lg shadow-emerald-500/20 transition hover:-translate-y-1 hover:bg-emerald-400"
            >
              Start Your Journey
              <BsArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-gray-100 bg-white px-5 py-9 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">

          <div className="text-center md:text-left">
            <BrandLogo footer />

            <p className="mt-3 text-xs text-gray-500">
              Practice smarter. Prepare better. Achieve more.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-xs font-semibold text-gray-500">
            <a href="#features" className="transition hover:text-emerald-700">
              Features
            </a>

            <Link to="/auth" className="transition hover:text-emerald-700">
              Sign In
            </Link>

            <Link to="/auth" className="transition hover:text-emerald-700">
              Get Started
            </Link>
          </div>
        </div>

        <div className="mx-auto mt-7 max-w-7xl border-t border-gray-100 pt-5 text-center text-xs text-gray-400">
          © {new Date().getFullYear()} Nexora AI. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Home;
