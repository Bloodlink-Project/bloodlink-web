import Image from "next/image";
import Link from "next/link";
import React from "react";

interface DashboardButtonProps {
  text: string;
  href?: string;
  active?: boolean;
  activeImage: string;
  inactiveImage: string;
  sideBarOpen?: boolean;
  onClick?: () => void;
}

const DashboardButton = (props: DashboardButtonProps) => {
  return (
    <Link
      href={`${props.href ? props.href : "#"}`}
      className={`flex items-center p-2 rounded-lg text-sm ${
        props.active
          ? `text-[#DD2804] font-semibold ${props.sideBarOpen && "sm:bg-[#FFE2E5]"} w-fit sm:w-full`
          : "text-[#737791] font-thin hover:bg-gray-50"
      }`}
      onClick={props.onClick}
    >
      <Image
        src={props.active ? props.activeImage : props.inactiveImage}
        alt={`${props.text} icon`}
        width={26}
        height={26}
        className="mr-1 transition duration-75"
      />
      <span className={`ms-3 hidden ${props.sideBarOpen &&" sm:block"}`}>{props.text}</span>
    </Link>
  );
};

export default DashboardButton;
