'use client';

import Image from 'next/image';
import React, { useState } from 'react';
import DashboardButton from '../Button/DashboardButton';
import ContactDeveloper from '../ui/ContactDeveloper';

interface ButtonData {
  text: string;
  value: string;
  activeImage: string;
  inactiveImage: string;
}

const sidebarButtons: ButtonData[] = [
  {
    text: 'Dashboard',
    value: 'Dashboard',
    activeImage: '/DashboardActive.png',
    inactiveImage: '/DashboardInactive.png',
  },
  {
    text: 'Donors',
    value: 'Donors',
    activeImage: '/DonorActive.png',
    inactiveImage: '/DonorInactive.png',
  },
  {
    text: 'Add User',
    value: 'AddUser',
    activeImage: '/AddUserActive.png',
    inactiveImage: '/AddUserInactive.png',
  },
  {
    text: 'Inventory',
    value: 'Inventory',
    activeImage: '/InventoryActive.png',
    inactiveImage: '/InventoryInactive.png',
  },
  {
    text: 'Donation Report',
    value: 'DonationReport',
    activeImage: '/DonationReportActive.png',
    inactiveImage: '/DonationReportInactive.png',
  },
  {
    text: 'Recommendations',
    value: 'Recommendations',
    activeImage: '/RecommendationActive.png',
    inactiveImage: '/RecommendationInactive.png',
  },
  {
    text: 'Settings',
    value: 'Settings',
    activeImage: '/SettingActive.png',
    inactiveImage: '/SettingInactive.png',
  },
];

interface SidebarProps {
  isSidebarCollapsed: boolean;
  setIsSidebarCollapse: (value: boolean) => void;
}

const Sidebar = (props: SidebarProps) => {
  const [activeButton, setActiveButton] = useState<string>('Dashboard');

  return (
    <aside
      id="default-sidebar"
      className={`fixed top-0 left-0 z-40 w-64 h-screen transition-transform -translate-x-3/4 ${
        !props.isSidebarCollapsed && 'sm:translate-x-0'
      } bg-white border-r border-white `}
      aria-label="Sidebar"
    >
      <div className="h-full px-3 py-4 overflow-y-auto ">
        <ul
          className={`space-y-2 font-medium flex flex-col items-end ${
            !props.isSidebarCollapsed && 'sm:items-stretch'
          } justify-between h-full`}
        >
          <div>
            {/* <span className="flex justify-between items-center"> */}
            <h1 className="flex justify-between items-center text-2xl font-medium mb-7 ">
              <span
                className={`items-center hidden ${
                  !props.isSidebarCollapsed && 'sm:flex'
                }`}
              >
                <Image
                  src={'/Logo.svg'}
                  alt="Logo"
                  width={36}
                  height={36}
                  className=" self-end"
                />
                <span
                  className={`hidden ${
                    !props.isSidebarCollapsed && 'sm:block'
                  }`}
                >
                  BloodLink
                </span>
              </span>

              {!props.isSidebarCollapsed ? (
                <Image
                  src={'/left-arrow.png'}
                  alt="close sidebar icon"
                  width={24}
                  height={24}
                  onClick={() => props.setIsSidebarCollapse(true)}
                  className="hidden sm:block"
                />
              ) : (
                <Image
                  src={'/right-arrow.png'}
                  alt="open sidebar icon"
                  width={24}
                  height={24}
                  className="ml-2 hidden sm:block"
                  onClick={() => props.setIsSidebarCollapse(false)}
                />
              )}
            </h1>
            {/* </span> */}

            {sidebarButtons.map(
              ({ text, value, activeImage, inactiveImage }) => (
                <li key={value}>
                  <DashboardButton
                    text={text}
                    active={activeButton === value}
                    activeImage={activeImage}
                    inactiveImage={inactiveImage}
                    sideBarOpen={!props.isSidebarCollapsed}
                    onClick={() => setActiveButton(value)}
                  />
                </li>
              )
            )}
            <li>
              <DashboardButton
                href="/api/auth/logout"
                prefetch={false}
                text="Sign Out"
                activeImage={'/SignOutActive.png'}
                inactiveImage={'/SignOutInactive.png'}
              />
            </li>
          </div>
          <div className={`hidden ${!props.isSidebarCollapsed && 'sm:block'}`}>
            <li>
              <ContactDeveloper />
            </li>
          </div>
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;
