'use client';

import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
import Image from "next/image";

interface Language {
  code: string;
  name: string;
  flag: string;
}

const LanguageDropDownButton = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
  const [selectedLanguage, setSelectedLanguage] = useState<Language>({
    name: "Eng (US)",
    flag: "/English.svg",
    code: "en",
  });

  const toggleDropdown = () => {
    setIsDropdownOpen((prev) => !prev);
  };

  const languages: Language[] = [
    { code: "en", name: "Eng (US)", flag: "/English.svg" },
    { code: "fr", name: "Fra", flag: "/French.svg" },
    { code: "es", name: "Esp", flag: "/Spanish.svg" },
  ];

  return (
    <div className="relative inline-block text-left">
      {/* Button */}
      <button
        id="dropdownDefaultButton"
        onClick={toggleDropdown}
        className="font-medium text-sm text-center inline-flex items-center justify-center px-4 py-2 rounded-md hover:bg-gray-50 focus:outline-none"
        type="button"
      >
        <Image src={selectedLanguage.flag} alt={selectedLanguage.name} width={20} height={20} />
        <span className="mx-2 hidden lg:block">{selectedLanguage.name}</span>
        <FontAwesomeIcon className="text-[#A098AE]" icon={faChevronDown} />
      </button>

      {/* Dropdown */}
      {isDropdownOpen && (
        <div
          className="absolute right-0 mt-2 w-40 bg-white border rounded-md shadow-lg z-10"
          role="menu"
          aria-orientation="vertical"
          aria-labelledby="dropdownDefaultButton"
        >
          {languages.map((language) => (
            <button
              key={language.code}
              className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 flex items-center"
              onClick={() => {
                setSelectedLanguage(language);
                setIsDropdownOpen(false);
              }}
            >
              <Image
                src={language.flag}
                alt={language.name}
                width={18}
                height={18}
                className="mr-2"
              />
              {language.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default LanguageDropDownButton;