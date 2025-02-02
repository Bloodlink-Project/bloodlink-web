'use client';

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

const Sidebar = () => {
  const [activeButton, setActiveButton] = useState<string>('Dashboard');
  return (
    <aside
      id="default-sidebar"
      className="fixed top-0 left-0 z-40 w-64 h-screen transition-transform -translate-x-3/4 sm:translate-x-0 bg-white border-r border-white shadow-sm"
      aria-label="Sidebar"
    >
      <div className="h-full px-3 py-4 overflow-y-auto ">
        <ul className="space-y-2 font-medium flex flex-col items-end sm:items-stretch justify-between h-full">
          <div>
            <h1 className="flex text-2xl font-medium mb-7 items-end">
              {/* <Image src={""} alt="Logo" width={36} height={36}/> */}
              <span className="hidden sm:block">BloodLink</span>
            </h1>
            {sidebarButtons.map(
              ({ text, value, activeImage, inactiveImage }) => (
                <li key={value}>
                  <DashboardButton
                    text={text}
                    active={activeButton === value}
                    activeImage={activeImage}
                    inactiveImage={inactiveImage}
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
          <div className="hidden sm:block">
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
