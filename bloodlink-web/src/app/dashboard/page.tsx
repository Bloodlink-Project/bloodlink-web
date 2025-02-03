'use client';
import { useState } from 'react';
import Image from 'next/image';
// import Example from "../../../components/Dashboard/LineChart";
import LineGraph from '../../../components/Dashboard/LineChart';
import BarGraph from '../../../components/Dashboard/BarChart';
import AreaGraph from '../../../components/Dashboard/AreaChart';
import InvGraph from '../../../components/Dashboard/InvChart';
import RecentCampaigns from '../../../components/Dashboard/RecCamp';
// import PieGraph from "../../../components/Dashboard/PieChart";
import React from 'react';
import Sidebar from '../../../components/Navigation/Sidebar';
import Navbar from '../../../components/Navigation/Navbar';

const Dashboard = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);
  return (
    <div className="h-screen relative">
      <Navbar />

      <div className="flex">
        {/* Sidebar */}
        <div
          className={`flex-none transition-all duration-300 ease-in-out w-16 ${
            isSidebarCollapsed ? 'w-16' : 'w-16 sm:w-64' // Adjust widths as needed
          }`}
        >
          <Sidebar
            isSidebarCollapsed={isSidebarCollapsed}
            setIsSidebarCollapse={setIsSidebarCollapsed}
          />
        </div>
        {/* Main Content */}
        <div className="px-5 bg-[#F9FAFB] text-[#05004E] h-fit py-10 w-full">
          <div className="flex items-center justify-center gap-4 mx-2">
            <div className="flex flex-col items-start bg-white w-full px-3 py-5 rounded-lg shadow-md shadow-[#EEEEEE]">
              <h1 className="font-semibold">Today&apos;s stats</h1>
              <p className="font-thin text-xs pb-5">Summary</p>
              <div className="flex items-center w-full justify-between">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex flex-col items-start bg-[#FFE2E5] px-3 py-5 rounded-lg gap-1 transition-all duration-300 ease-in-out hover:scale-105">
                    <div className="bg-[#FA5A7D] rounded-full p-2 mb-1 transition-all duration-300 ease-in-out hover:scale-110">
                      <Image
                        src="/bloodbagicon.png"
                        width={15}
                        height={10}
                        alt="This is an icon"
                      />
                    </div>
                    <h1 className="font-semibold text-lg">800+</h1>
                    <p className="text-sm">Donations</p>
                    <p className="text-[#4079ED] text-xs">
                      <span className="text-[#3CD856]">+8%</span> from yesterday
                    </p>
                  </div>

                  <div className="flex flex-col items-start bg-[#E8F3FF] px-3 py-5 rounded-lg gap-1 transition-all duration-300 ease-in-out hover:scale-105">
                    <div className="bg-[#2064F1] rounded-full p-2 mb-1 transition-all duration-300 ease-in-out hover:scale-110">
                      <Image
                        src="/locicon.png"
                        width={15}
                        height={10}
                        alt="This is an icon"
                      />
                    </div>
                    <h1 className="font-semibold text-lg">300</h1>
                    <p className="text-sm">Active sites</p>
                    <p className="text-[#4079ED] text-xs">
                      <span className="text-[#3CD856]">+8%</span> from yesterday
                    </p>
                  </div>

                  <div className="flex flex-col items-start bg-[#DCFCE7] px-3 py-5 rounded-lg gap-1 transition-all duration-300 ease-in-out hover:scale-105">
                    <div className="bg-[#3CD856] rounded-full p-2 mb-1 transition-all duration-300 ease-in-out hover:scale-110">
                      <Image
                        src="/reqicon.png"
                        width={15}
                        height={10}
                        alt="This is an icon"
                      />
                    </div>
                    <h1 className="font-semibold text-lg">5</h1>
                    <p className="text-sm">Requests</p>
                    <p className="text-[#4079ED] text-xs">
                      <span className="text-[#DD2804]">-8%</span> from yesterday
                    </p>
                  </div>

                  <div className="flex flex-col items-start bg-[#F3E8FF] px-3 py-5 rounded-lg gap-1 transition-all duration-300 ease-in-out hover:scale-105">
                    <div className="bg-[#BF83FF] rounded-full p-2 mb-1 transition-all duration-300 ease-in-out hover:scale-110">
                      <Image
                        src="/uniticon.png"
                        width={15}
                        height={10}
                        alt="This is an icon"
                      />
                    </div>
                    <h1 className="font-semibold text-lg">
                      400<span className="font-thin text-sm"> Units</span>
                    </h1>
                    <p className="text-sm">Blood used</p>
                    <p className="text-[#4079ED] text-xs">
                      <span className="text-[#3CD856]">+5%</span> from yesterday
                    </p>
                  </div>

                  <div className="flex flex-col items-start bg-[#FFF4DE] px-3 py-5 rounded-lg gap-1 transition-all duration-300 ease-in-out hover:scale-105">
                    <div className="bg-[#FF947A] rounded-full p-2 mb-1 transition-all duration-300 ease-in-out hover:scale-110">
                      <Image
                        src="/donoricon.png"
                        width={15}
                        height={10}
                        alt="This is an icon"
                      />
                    </div>
                    <h1 className="font-semibold text-lg">100</h1>
                    <p className="text-sm">New donors</p>
                    <p className="text-[#4079ED] text-xs">
                      <span className="text-[#3CD856]">+8%</span> from yesterday
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[#FF2A00] rounded-full p-3 bg-opacity-70 transition-all duration-300 ease-in-out hover:scale-110">
              <div className="flex flex-col items-center justify-center bg-white p-2 rounded-full w-44 h-44 shadow-lg ">
                <h1 className="font-semibold text-4xl">8</h1>
                <p>New Suggestions</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4 mx-2 ">
            <div className="bg-white flex flex-col items-start justify-center rounded-lg shadow-md w-1/3 mt-5 h-64 gap-2 p-6">
              <h1 className="font-semibold">Recent requests</h1>
              <div className="flex w-full items-center justify-between gap-2 bg-[#FFE2E5] pt-2 pr-2 pb-2 rounded-lg transition-all duration-300 ease-in-out hover:scale-110">
                <div className="flex gap-2 items-center">
                  <div className="bg-[#FA5A7D] h-10 w-2 rounded-tr-lg rounded-br-lg"></div>
                  <p className="pr-16">Hospital name</p>
                </div>
                <p className="text-xs text-[#7B91B0]">4hr ago</p>
              </div>

              <div className="flex w-full items-center justify-between gap-2 bg-[#E8F3FF] pt-2 pr-2 pb-2 rounded-lg transition-all duration-300 ease-in-out hover:scale-110">
                <div className="flex gap-2 items-center">
                  <div className="bg-[#2064F1] h-10 w-2 rounded-tr-lg rounded-br-lg"></div>
                  <p className="pr-16">Hospital name</p>
                </div>
                <p className="text-xs text-[#7B91B0]">4hr ago</p>
              </div>

              <div className="flex w-full  items-center justify-between gap-2 bg-[#DCFCE7] pt-2 pr-2 pb-2 rounded-lg transition-all duration-300 ease-in-out hover:scale-110">
                <div className="flex gap-2 items-center">
                  <div className="bg-[#3CD856] h-10 w-2 rounded-tr-lg rounded-br-lg"></div>
                  <p className="pr-16">Hospital name</p>
                </div>
                <p className="text-xs text-[#7B91B0]">4hr ago</p>
              </div>
            </div>
            <div className="bg-white flex flex-col items-start justify-center rounded-lg shadow-md w-2/3 mt-5 pt-5  h-64 gap-3">
              <h1 className="font-semibold pl-4">Donation insights</h1>
              <div className="w-full h-full">
                <LineGraph />
              </div>
            </div>
          </div>

          <div className="mx-3 bg-white mt-10 rounded-lg shadow-md p-5">
            <h1 className="font-semibold pl-6">Total donors</h1>
            <div className="w-full h-80">
              <BarGraph />
            </div>
          </div>

          <div className="flex items-center mx-3 gap-4">
            <div className="bg-white mt-10 rounded-lg shadow-md py-5 pl-6 w-1/2">
              <h1 className="font-semibold">Request fulfillment</h1>
              <div className="w-full h-60">
                <AreaGraph />
              </div>
            </div>

            <div className="bg-white mt-10 rounded-lg shadow-md py-5 w-1/2">
              <h1 className="font-semibold pl-6">Inventory Analytics</h1>
              <div className="w-full h-60">
                <InvGraph />
              </div>
            </div>

            {/* <div className="bg-white mt-10 rounded-lg shadow-md py-5 w-fit">
            <h1 className="font-semibold pl-6">Inventory Analytics</h1>
            <div className="w-[250px] h-60 z-20">
                <PieGraph />
            </div>
          </div> */}
          </div>
          <div className="flex items-center justify-center gap-4 mx-2 mt-10">
            <RecentCampaigns title="Recent Campaigns" />
            <RecentCampaigns title="Upcoming Campaigns" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
