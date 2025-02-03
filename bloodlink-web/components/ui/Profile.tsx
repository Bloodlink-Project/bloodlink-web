import React from "react";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";

interface ProfileProps {
  name: string;
  role: string;
  profileImage?: string;
}

const Profile = (props: ProfileProps) => {
  return (
    <div className="flex items-center justify-between gap-1 sm:gap-3">
      {props.profileImage && (
        <Image
          src={props.profileImage}
          alt="Profile Image"
          width={37}
          height={30}
          className="rounded-xl"
        />
      )}
      <div className="sm:flex flex-col hidden">
        <span className="text-sm">{props.name}</span>
        <span className="text-sm text-[#737791]">{props.role}</span>
      </div>
      <FontAwesomeIcon icon={faChevronDown} className="self-start size-3"/>
    </div>
  );
};

export default Profile;
