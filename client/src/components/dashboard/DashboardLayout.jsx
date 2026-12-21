
import React from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "./Sidebar";
import DashboardNavbar from "./DashboardNavbar";

const DashboardLayout = () => {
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
