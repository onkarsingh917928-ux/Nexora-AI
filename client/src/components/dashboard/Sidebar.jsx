
import React from "react";
import { Link, useLocation } from "react-router-dom";

import {
  BsGrid,
  BsMic,
  BsClockHistory,
  BsFileEarmarkPerson,
  BsGraphUp,
  BsGear,
  BsStars,
  BsBullseye,
  BsCodeSlash,
  BsBook,
  BsWallet2,
  BsCoin,
  BsArrowUpRight,
  BsX
} from "react-icons/bs";

const Sidebar = ({ isOpen = false, onClose = () => {} }) => {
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
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`
          fixed lg:sticky top-0 left-0 z-50
          flex flex-col w-72 lg:w-64 h-screen
          bg-white border-r border-gray-100
          px-5 py-6 overflow-y-auto
          transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
        `}
      >
        {/* Brand */}
        <div className="flex items-center justify-between px-2 mb-10">
          <Link
            to="/"
            onClick={onClose}
            className="flex items-center gap-3 group"
          >
            <div className="flex items-center justify-center w-11 h-11 rounded-xl overflow-hidden shadow-lg shadow-emerald-200/50 group-hover:scale-105 transition-transform">
              <img
                src="/nexora-logo.png"
                alt="Nexora AI Logo"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex flex-col">
              <span className="text-xl font-extrabold tracking-tight text-gray-900">
                Nexora <span className="text-emerald-600">AI</span>
              </span>

              <span className="text-[9px] font-semibold tracking-[2px] text-gray-400 uppercase">
                Your Career. Reimagined.
              </span>
            </div>
          </Link>

          {/* Mobile Close Button */}
          <button
            onClick={onClose}
            className="lg:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100"
            aria-label="Close sidebar"
          >
            <BsX size={25} />
          </button>
        </div>

        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-[2px] px-3 mb-4">
          Workspace
        </p>

        {/* Navigation */}
        <nav className="space-y-1.5">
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
                onClick={onClose}
                className={`group flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
                  active
                    ? "bg-emerald-50 text-emerald-700 shadow-sm"
                    : "text-gray-500 hover:bg-gray-50 hover:text-emerald-700"
                }`}
              >
                <Icon
                  size={19}
                  className={`shrink-0 transition-colors ${
                    active
                      ? "text-emerald-600"
                      : "text-gray-400 group-hover:text-emerald-600"
                  }`}
                />

                <span className="text-sm">{item.name}</span>

                {active && (
                  <span className="ml-auto w-1.5 h-1.5 rounded-full bg-emerald-500" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Section */}
        <div className="mt-auto pt-8">
          <div className="relative overflow-hidden bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-100 rounded-2xl p-4">
            <div className="absolute -right-5 -top-5 w-20 h-20 bg-emerald-100/60 rounded-full blur-xl" />

            <div className="relative flex items-center gap-2 text-emerald-700 mb-2">
              <BsStars size={17} />
              <span className="text-sm font-bold">Keep improving!</span>
            </div>

            <p className="relative text-xs text-gray-500 leading-relaxed">
              Practice regularly and build confidence for your next interview.
            </p>
          </div>

          <Link
            to="/"
            onClick={onClose}
            className="flex items-center gap-3 text-gray-500 hover:text-emerald-700 mt-6 px-3 text-sm transition-colors"
          >
            <BsGear size={18} />
            <span>Back to Home</span>
            <BsArrowUpRight size={14} className="ml-auto" />
          </Link>

          <div className="mt-6 px-3">
            <p className="text-[10px] text-gray-300 font-medium tracking-wide">
              © {new Date().getFullYear()} NEXORA AI
            </p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
