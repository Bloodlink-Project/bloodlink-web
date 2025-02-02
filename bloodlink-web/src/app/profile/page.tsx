import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import EditProfileForm from "../../../components/ui/EditProfileForm";
import SideProfile from "../../../components/ui/SideProfile";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft } from "@fortawesome/free-solid-svg-icons";

const Profile = () => {
  return (
    <Card className="h-screen bg-white shadow-md m-6">
      <CardContent className="flex h-full">
        <div className="w-[30%] p-6 ">
          <h1 className="text-xl flex items-center font-semibold m-6 self-start">
            <FontAwesomeIcon icon={faChevronLeft} />
            <span className="ml-3 hidden md:flex">Profile</span>
          </h1>
          <div className="hidden md:block">
            <SideProfile
              name="Hospital Name"
              licenseNumber="License Number"
              location="Location"
              contact="Contact"
            />
          </div>
        </div>
        <div className="w-[0.5px] bg-gray-300 hidden md:block"></div>
        <div className="flex-1 p-6">
          {/* <span className="md:hidden">
            <FontAwesomeIcon icon={faChevronLeft} />

          </span> */}

          <EditProfileForm type="user" />
        </div>
      </CardContent>
    </Card>
  );
};

export default Profile;
