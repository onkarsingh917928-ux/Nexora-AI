
import React, {
  useEffect,
  useState,
  useCallback,
  memo
} from "react";

import { Outlet } from "react-router-dom";
import { useDispatch } from "react-redux";
import axios from "axios";
import { BsList } from "react-icons/bs";

import Sidebar from "./Sidebar";
import DashboardNavbar from "./DashboardNavbar";

import { setUserdata } from "../../redux/userSlice";
import { ServerUrl } from "../../config";

const DashboardLayout = () => {
  const dispatch = useDispatch();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Fetch logged-in user
  const fetchCurrentUser = useCallback(async (signal) => {
    try {
      const response = await axios.get(
        `${ServerUrl}/api/user/current-user`,
        {
          withCredentials: true,
          signal,
          timeout: 20000
        }
      );

      if (
        response.data?.success &&
        response.data?.user
      ) {
        dispatch(setUserdata(response.data.user));
      }

    } catch (error) {
      if (
        error.code === "ERR_CANCELED" ||
        axios.isCancel(error)
      ) {
        return;
      }

      console.error(
        "Failed to fetch current user:",
        error.response?.data?.message || error.message
      );
    }
  }, [dispatch]);

  // Fetch user once when dashboard layout mounts
  useEffect(() => {
    const controller = new AbortController();

    fetchCurrentUser(controller.signal);

    return () => {
      controller.abort();
    };
  }, [fetchCurrentUser]);

  // Mobile sidebar controls
  const openSidebar = useCallback(() => {
    setSidebarOpen(true);
  }, []);

  const closeSidebar = useCallback(() => {
    setSidebarOpen(false);
  }, []);

  // Prevent background scrolling when mobile sidebar is open
  useEffect(() => {
    if (!sidebarOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [sidebarOpen]);

  return (
    <div className="min-h-screen bg-[#f6faf7] flex">

      {/* SIDEBAR */}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={closeSidebar}
      />

      <main className="flex-1 min-w-0 w-full">

        {/* MOBILE HEADER */}
        <header className="lg:hidden sticky top-0 z-30 bg-white border-b border-gray-100 px-4 py-3 flex items-center gap-3">

          <button
            type="button"
            onClick={openSidebar}
            aria-label="Open navigation menu"
            aria-expanded={sidebarOpen}
            className="w-10 h-10 shrink-0 flex items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition"
          >
            <BsList size={25} />
          </button>

          <div className="flex items-center gap-2">

            <img
              src="/nexora-logo.png"
              alt="Nexora AI"
              width="36"
              height="36"
              loading="eager"
              decoding="async"
              className="w-9 h-9 rounded-lg object-cover"
              fetchPriority="high"
            />

            <span className="font-extrabold text-lg text-gray-900">
              Nexora <span className="text-emerald-600">AI</span>
            </span>

          </div>

        </header>

        {/* NAVBAR */}
        <DashboardNavbar />

        {/* PAGE CONTENT */}
        <Outlet />

      </main>

    </div>
  );
};

export default memo(DashboardLayout);
