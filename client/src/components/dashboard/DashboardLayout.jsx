
import React, { useEffect, useState } from "react";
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

  useEffect(() => {
    const fetchCurrentUser = async () => {
      try {
        const response = await axios.get(
          `${ServerUrl}/api/user/current-user`,
          {
            withCredentials: true
          }
        );

        if (response.data.success && response.data.user) {
          dispatch(setUserdata(response.data.user));
        }
      } catch (error) {
        console.error(
          "Failed to fetch current user:",
          error.response?.data?.message || error.message
        );
      }
    };

    fetchCurrentUser();
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-[#f6faf7] flex">

      {/* Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main Content */}
      <main className="flex-1 min-w-0 w-full">

        {/* Mobile Header */}
        <div className="lg:hidden sticky top-0 z-30 bg-white border-b border-gray-100 px-4 py-3 flex items-center gap-3">

          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open navigation menu"
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition"
          >
            <BsList size={25} />
          </button>

          <div className="flex items-center gap-2">
            <img
              src="/nexora-logo.png"
              alt="Nexora AI"
              className="w-9 h-9 rounded-lg object-cover"
            />

            <span className="font-extrabold text-lg text-gray-900">
              Nexora <span className="text-emerald-600">AI</span>
            </span>
          </div>
        </div>

        {/* Existing Navbar */}
        <DashboardNavbar />

        {/* Dashboard Page */}
        <Outlet />

      </main>
    </div>
  );
};

export default DashboardLayout;
