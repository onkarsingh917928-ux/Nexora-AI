
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/Home";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import DashboardSection from "./pages/DashboardSection";
import InterviewSetup from "./pages/InterviewSetup";
import InterviewSession from "./pages/InterviewSession";
import Performance from "./pages/Performance";
import ImprovementPlan from "./pages/ImprovementPlan";
import DailyProblem from "./pages/DailyProblem";
import SubmissionHistory from "./pages/SubmissionHistory";
import ProblemLibrary from "./pages/ProblemLibrary";
import TransactionHistory from "./pages/TransactionHistory";
import BuyCredits from "./pages/BuyCredits";

import DashboardLayout from "./components/dashboard/DashboardLayout";

const App = () => {
  return (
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
  );
};

export default App;
