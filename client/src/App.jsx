
import React, { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import DashboardLayout from "./components/dashboard/DashboardLayout";

// Lazy loaded pages
const Home = lazy(() => import("./pages/Home"));
const Auth = lazy(() => import("./pages/Auth"));

const Dashboard = lazy(() => import("./pages/Dashboard"));
const DashboardSection = lazy(() => import("./pages/DashboardSection"));

const InterviewSetup = lazy(() => import("./pages/InterviewSetup"));
const InterviewSession = lazy(() => import("./pages/InterviewSession"));

const Performance = lazy(() => import("./pages/Performance"));
const ImprovementPlan = lazy(() => import("./pages/ImprovementPlan"));

const DailyProblem = lazy(() => import("./pages/DailyProblem"));
const SubmissionHistory = lazy(() => import("./pages/SubmissionHistory"));
const ProblemLibrary = lazy(() => import("./pages/ProblemLibrary"));

const TransactionHistory = lazy(() => import("./pages/TransactionHistory"));
const BuyCredits = lazy(() => import("./pages/BuyCredits"));

// Loading screen
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-[#f6faf7]">
    <div className="flex flex-col items-center gap-3">
      <div className="w-10 h-10 border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin" />
      <p className="text-sm font-medium text-emerald-700">
        Loading Nexora AI...
      </p>
    </div>
  </div>
);

const App = () => {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* Public Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/auth" element={<Auth />} />

        {/* Shared Dashboard Layout */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />

          <Route path="interview" element={<InterviewSetup />} />

          <Route
            path="interview/session"
            element={<InterviewSession />}
          />

          <Route path="history" element={<DashboardSection />} />

          <Route path="submissions" element={<SubmissionHistory />} />

          <Route path="transactions" element={<TransactionHistory />} />

          <Route path="buy-credits" element={<BuyCredits />} />

          <Route path="resume" element={<DashboardSection />} />

          <Route path="performance" element={<Performance />} />

          <Route path="improvement" element={<ImprovementPlan />} />

          <Route path="daily-problem" element={<DailyProblem />} />

          <Route path="problem-library" element={<ProblemLibrary />} />
        </Route>

        {/* Invalid Routes */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
};

export default App;
