import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBell } from "@fortawesome/free-regular-svg-icons";
import { faCircle } from "@fortawesome/free-solid-svg-icons";

interface NotificationProps {
    count: number;
}

const Notification = (props : NotificationProps) => {
  return (
    <button className="flex bg-[#FFFAF1] p-3 rounded-md w-fit h-fit relative">
      <FontAwesomeIcon className="text-[#FFA412]" icon={faBell} />
      {props.count > 0 && <FontAwesomeIcon
        width={6.5}
        height={6.5}
        className="text-[#EB5757] absolute top-0.5 right-1"
        icon={faCircle}
      />}
    </button>
  );
};

export default Notification;
