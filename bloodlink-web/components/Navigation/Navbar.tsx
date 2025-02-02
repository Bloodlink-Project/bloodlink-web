import React from "react";
import Search from "../ui/Search";
import LanguageDropDownButton from "../Button/LanguageDropDownButton";
import Notification from "../ui/Notification";
import Profile from "../ui/Profile";

const Navbar = () => {
  return (
    <div className="flex md:justify-between w-full bg-white p-4 md:items-center justify-center">
      <h1 className="font-semibold hidden lg:block">Dashboard</h1>
      <div className="flex flex-1 lg:flex-none gap-2 md:gap-4 justify-between items-center">
        <Search />
        <LanguageDropDownButton />
        <Notification count={1} />
        <Profile profileImage="/profile.png" name="Mufiq" role="Admin" />
      </div>
    </div>
  );
};

export default Navbar;
