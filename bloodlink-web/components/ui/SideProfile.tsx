import React from "react";
import Image from "next/image";

interface SideProfileProps {
  name: string;
  licenseNumber?: string;
  role?: string;
  location: string;
  contact: string;
}
const SideProfile = (props: SideProfileProps) => {
  return (
    <div className="flex flex-col items-center mt-8">
      <Image src="/building.svg" alt="building" width={100} height={100} />
      <ul className="text-[#858585] mt-4 space-y-4">
        <li className="flex ">
          <Image src={"/pen.svg"} alt="Name" width={24} height={24} />{" "}
          <span className="ml-3">{props.name}</span>
        </li>
        <li className={`flex ${props.licenseNumber ? "" : "hidden"}`}>
          <Image
            src={"/license.svg"}
            alt="License number"
            width={24}
            height={24}
          />
          <span className="ml-3">{props.licenseNumber}</span>
        </li>
        <li className={`flex ${props.role ? "" : "hidden"}`}>
          <Image src={"/role.svg"} alt="Role" width={24} height={24} />
          <span className="ml-3">{props.role}</span>
        </li>
        <li className="flex">
          <Image src={"/location.svg"} alt="Location" width={24} height={24} />
          <span className="ml-3">{props.location}</span>
        </li>
        <li className="flex">
          <Image src={"/contact.svg"} alt="Contact" width={24} height={24} />
          <span className="ml-3">{props.contact}</span>
        </li>
      </ul>
    </div>
  );
};

export default SideProfile;
