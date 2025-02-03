import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

interface DashboardButtonProps {
  text: string;
  href?: string;
  active?: boolean;
  activeImage: string;
  inactiveImage: string;
  sideBarOpen?: boolean;
  onClick?: () => void;
  prefetch?: boolean;
}

const DashboardButton = ({
  text,
  href,
  active,
  activeImage,
  inactiveImage,
  onClick,
  sideBarOpen,
  prefetch = true,
}: DashboardButtonProps) => {
  return (
    <Link
      prefetch={prefetch}
      href={`${href ? href : '#'}`}
      className={`flex items-center p-2 rounded-lg text-sm ${
        active
          ? 'text-[#DD2804] font-semibold sm:bg-[#FFE2E5] w-fit sm:w-full'
          : 'text-[#737791] font-thin hover:bg-gray-50'
      }`}
      onClick={onClick}
    >
      <Image
        src={active ? activeImage : inactiveImage}
        alt={`${text} icon`}
        width={26}
        height={26}
        className="mr-1 transition duration-75"
      />
      <span className={`ms-3 hidden ${sideBarOpen && ' sm:block'}`}>
        {text}
      </span>
    </Link>
  );
};

export default DashboardButton;
