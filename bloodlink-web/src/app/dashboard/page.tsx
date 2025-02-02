'use client';
import React from 'react';
import Sidebar from '../../../components/Navigation/Sidebar';

const Dashboard = () => {
  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <div className="w-16 sm:w-64">
        <Sidebar />
      </div>

      {/* Main Content */}
      <div className="flex-1 bg-[#FAFBFC]">
        <div>Main content</div>
      </div>
    </div>
  );
};

export default Dashboard;
