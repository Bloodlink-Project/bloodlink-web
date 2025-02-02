"use client";
import React, { use } from "react";
import Sidebar from "../../../components/Navigation/Sidebar";
import Navbar from "../../../components/Navigation/Navbar";
import { useState } from "react";

const Dashboard = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);
  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <div
        className={`flex-none transition-all duration-300 ease-in-out w-16 ${
          isSidebarCollapsed ? "w-16" : "w-16 sm:w-64" // Adjust widths as needed
        }`}
      >
        <Sidebar
          isSidebarCollapsed={isSidebarCollapsed}
          setIsSidebarCollapse={setIsSidebarCollapsed}
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex-col bg-[#FAFBFC]">
        <Navbar />
        <div>Main content</div>
      </div>
    </div>
  );
};

export default Dashboard;
