
import React, { useEffect } from "react";
import { Outlet } from "react-router-dom";
import { useDispatch } from "react-redux";
import axios from "axios";

import Sidebar from "./Sidebar";
import DashboardNavbar from "./DashboardNavbar";

import { setUserdata } from "../../redux/userSlice";
import { ServerUrl } from "../../config";

const DashboardLayout = () => {
  const dispatch = useDispatch();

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
      {/* Left Sidebar */}
      <Sidebar />

      {/* Main Dashboard Content */}
      <main className="flex-1 min-w-0">
        {/* Top Navbar */}
        <DashboardNavbar />

        {/* Current Page */}
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;
