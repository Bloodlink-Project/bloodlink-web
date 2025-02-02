'use client';
import Profile from '../profile/page';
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
        <div>
          <Profile />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
