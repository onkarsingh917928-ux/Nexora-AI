
import React, {
  useState,
  useEffect,
  useCallback,
  memo
} from "react";

import { useSelector, useDispatch } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

import {
  BsBell,
  BsCoin,
  BsGrid,
  BsCodeSlash,
  BsPerson,
  BsBoxArrowRight,
  BsChevronDown
} from "react-icons/bs";

import { FaUserAstronaut } from "react-icons/fa";

import { clearUserdata } from "../../redux/userSlice";
import { ServerUrl } from "../../config";

const DashboardNavbar = () => {
  const userData = useSelector((state) => state.user.userData);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const [profileOpen, setProfileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const name = userData?.name || "Learner";
  const credits = userData?.credits ?? "--";

  const isDailyProblem =
    location.pathname.includes("/dashboard/daily-problem");

  // Close profile dropdown when route changes
  useEffect(() => {
    setProfileOpen(false);
  }, [location.pathname]);

  // Logout
  const handleLogout = useCallback(async () => {
    if (loggingOut) return;

    try {
      setLoggingOut(true);

      await axios.post(
        `${ServerUrl}/api/auth/logout`,
        {},
        {
          withCredentials: true,
          timeout: 15000
        }
      );

      dispatch(clearUserdata());
      setProfileOpen(false);

      navigate("/", { replace: true });

    } catch (error) {
      console.error("Logout error:", error);

      alert(
        error.response?.data?.message ||
        "Unable to logout. Please try again."
      );

    } finally {
      setLoggingOut(false);
    }
  }, [loggingOut, dispatch, navigate]);

  const toggleProfile = useCallback(() => {
    setProfileOpen((prev) => !prev);
  }, []);

  const closeProfile = useCallback(() => {
    setProfileOpen(false);
  }, []);

  return (
    <header className="sticky top-0 z-30 w-full border-b border-emerald-100 bg-white/95 shadow-sm backdrop-blur-xl">

      <div className="mx-auto flex min-h-[64px] md:min-h-[76px] max-w-[1600px] items-center justify-between gap-2 px-3 sm:px-4 md:gap-4 md:px-8">

        {/* WORKSPACE TITLE */}
        <div className="min-w-0">

          <p className="text-[10px] sm:text-xs font-medium text-gray-400">
            Your workspace
          </p>

          <h2 className="truncate text-sm sm:text-base font-bold text-gray-800 md:text-lg">
            {isDailyProblem ? "Daily Challenge" : "Dashboard"}
          </h2>

        </div>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-2 lg:flex">

          <Link
            to="/dashboard"
            className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
              !isDailyProblem
                ? "bg-emerald-50 text-emerald-700"
                : "text-gray-500 hover:bg-gray-50 hover:text-emerald-700"
            }`}
          >
            <BsGrid />
            Dashboard
          </Link>

          <Link
            to="/dashboard/daily-problem"
            className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
              isDailyProblem
                ? "bg-emerald-500 text-white shadow-md shadow-emerald-200"
                : "text-gray-500 hover:bg-gray-50 hover:text-emerald-700"
            }`}
          >
            <BsCodeSlash />
            Problem of the Day
          </Link>

        </nav>

        {/* USER SECTION */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-3 md:gap-5">

          {/* CREDITS */}
          <Link
            to="/dashboard/buy-credits"
            className="flex items-center gap-1.5 rounded-xl border border-emerald-100 bg-emerald-50 px-2.5 py-2 sm:gap-2 sm:px-3 md:px-4"
          >
            <BsCoin className="text-emerald-600" />

            <span className="text-xs sm:text-sm font-bold text-emerald-700">
              {credits}
              <span className="hidden sm:inline"> Credits</span>
            </span>
          </Link>

          {/* NOTIFICATIONS */}
          <button
            type="button"
            aria-label="Notifications"
            className="hidden sm:flex h-10 w-10 items-center justify-center rounded-xl text-gray-500 transition hover:bg-emerald-50 hover:text-emerald-700"
          >
            <BsBell size={19} />
          </button>

          {/* PROFILE */}
          <div className="relative border-l border-gray-100 pl-2 sm:pl-3">

            <button
              type="button"
              onClick={toggleProfile}
              aria-expanded={profileOpen}
              aria-label="Open profile menu"
              className="flex items-center gap-1.5 rounded-xl p-1 transition hover:bg-emerald-50 sm:gap-2 sm:p-1.5"
            >

              <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-gradient-to-br from-emerald-100 to-teal-200 text-emerald-700 ring-2 ring-emerald-50">
                <FaUserAstronaut size={18} />
              </div>

              <div className="hidden text-left sm:block">

                <p className="max-w-28 truncate text-sm font-bold text-gray-800">
                  {name}
                </p>

                <p className="text-xs font-medium text-emerald-600">
                  Candidate
                </p>

              </div>

              <BsChevronDown
                className={`hidden text-gray-400 transition sm:block ${
                  profileOpen ? "rotate-180" : ""
                }`}
                size={12}
              />

            </button>

            {/* PROFILE DROPDOWN */}
            {profileOpen && (
              <>

                <div
                  className="fixed inset-0 z-40"
                  onClick={closeProfile}
                  aria-hidden="true"
                />

                <div className="absolute right-0 top-full z-50 mt-3 w-60 max-w-[calc(100vw-24px)] overflow-hidden rounded-2xl border border-emerald-100 bg-white shadow-xl">

                  <div className="border-b border-emerald-100 bg-gradient-to-br from-emerald-50 to-teal-50/70 p-4">

                    <p className="truncate text-sm font-bold text-gray-800">
                      {name}
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      Your Nexora AI account
                    </p>

                    <p className="mt-2 flex items-center gap-2 text-xs font-semibold text-emerald-700">
                      <BsCoin />
                      {credits} Credits available
                    </p>

                  </div>

                  <div className="p-2">

                    <Link
                      to="/dashboard"
                      onClick={closeProfile}
                      className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-gray-600 transition hover:bg-emerald-50 hover:text-emerald-700"
                    >
                      <BsPerson size={17} />
                      My Dashboard
                    </Link>

                    <Link
                      to="/dashboard/buy-credits"
                      onClick={closeProfile}
                      className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-gray-600 transition hover:bg-emerald-50 hover:text-emerald-700"
                    >
                      <BsCoin size={17} />
                      Buy Credits
                    </Link>

                    <div className="my-2 border-t border-gray-100" />

                    <button
                      type="button"
                      onClick={handleLogout}
                      disabled={loggingOut}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
                    >

                      <BsBoxArrowRight size={17} />

                      {loggingOut
                        ? "Logging out..."
                        : "Logout"}

                    </button>

                  </div>

                </div>

              </>
            )}

          </div>

        </div>

      </div>

      {/* MOBILE QUICK NAVIGATION */}
      <div className="flex items-center gap-2 px-3 pb-3 lg:hidden">

        <Link
          to="/dashboard"
          className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-semibold transition ${
            !isDailyProblem
              ? "bg-emerald-50 text-emerald-700"
              : "bg-gray-50 text-gray-500"
          }`}
        >
          <BsGrid size={15} />
          Dashboard
        </Link>

        <Link
          to="/dashboard/daily-problem"
          className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-semibold transition ${
            isDailyProblem
              ? "bg-emerald-500 text-white"
              : "bg-gray-50 text-gray-500"
          }`}
        >
          <BsCodeSlash size={15} />
          Daily Problem
        </Link>

      </div>

    </header>
  );
};

export default memo(DashboardNavbar);
