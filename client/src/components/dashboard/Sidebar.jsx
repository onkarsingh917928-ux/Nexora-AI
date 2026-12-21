
import React from "react";
import { Link, useLocation } from "react-router-dom";

import {
  BsGrid,
  BsMic,
  BsClockHistory,
  BsFileEarmarkPerson,
  BsGraphUp,
  BsGear,
  BsRobot,
  BsStars,
  BsBullseye,
  BsCodeSlash,
  BsBook,
  BsWallet2,
  BsCoin
} from "react-icons/bs";

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { name: "Dashboard", icon: BsGrid, path: "/dashboard" },
    { name: "Start Interview", icon: BsMic, path: "/dashboard/interview" },
    { name: "Problem Library", icon: BsBook, path: "/dashboard/problem-library" },
    { name: "Interview History", icon: BsClockHistory, path: "/dashboard/history" },
    { name: "Submission History", icon: BsCodeSlash, path: "/dashboard/submissions" },
    { name: "Transaction History", icon: BsWallet2, path: "/dashboard/transactions" },
    { name: "Buy Credits", icon: BsCoin, path: "/dashboard/buy-credits" },
    { name: "Resume Analyzer", icon: BsFileEarmarkPerson, path: "/dashboard/resume" },
    { name: "Performance", icon: BsGraphUp, path: "/dashboard/performance" },
    { name: "Improvement Plan", icon: BsBullseye, path: "/dashboard/improvement" }
  ];

  return (
    <aside className="hidden lg:flex flex-col w-64 min-h-screen bg-white border-r border-gray-100 px-5 py-7">

      {/* Logo */}
      <Link to="/" className="flex items-center gap-3 px-2 mb-12">
        <div className="bg-green-600 text-white p-2.5 rounded-xl">
          <BsRobot size={24} />
        </div>

        <span className="text-xl font-extrabold text-gray-900">
          Interview<span className="text-green-600">IQ</span>.AI
        </span>
      </Link>

      <p className="text-xs font-bold text-gray-400 uppercase tracking-wider px-3 mb-4">
        Workspace
      </p>

      {/* Navigation */}
      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          const active =
            item.path === "/dashboard"
              ? location.pathname === "/dashboard" ||
                location.pathname === "/dashboard/"
              : location.pathname === item.path ||
                location.pathname.startsWith(`${item.path}/`);

          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition ${
                active
                  ? "bg-green-50 text-green-700"
                  : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              <Icon size={19} />
              <span className="text-sm">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom Section */}
      <div className="mt-auto">
        <div className="bg-green-50 border border-green-100 rounded-2xl p-4">
          <div className="flex items-center gap-2 text-green-700 mb-2">
            <BsStars />
            <span className="text-sm font-bold">Keep improving!</span>
          </div>

          <p className="text-xs text-gray-500 leading-relaxed">
            Practice regularly and build confidence for your next interview.
          </p>
        </div>

        <Link
          to="/"
          className="flex items-center gap-3 text-gray-500 hover:text-green-700 mt-6 px-3 text-sm"
        >
          <BsGear size={18} />
          Back to Home
        </Link>
      </div>
    </aside>
  );
};

export default Sidebar;
