import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";

const Search = () => {
  return (
    <form className="lg:w-72 mx-auto">
      <div className="relative">
        <div className="absolute inset-y-0 start-0 flex items-center w-fit">
          <button
            type="submit"
            className="text-[#DD2804] btn end-2.5 bottom-2.5 focus:text-gray-400 focus:outline-none font-medium rounded-lg text-sm px-4 py-2 "
          >
            <FontAwesomeIcon icon={faMagnifyingGlass} />
          </button>
        </div>
        <input
          type="search"
          className="block w-full h-3 p-4 ps-10 text-sm text-gray-900 bg-[#F9FAFB] rounded-lg dark:placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-gray-50"
          placeholder="Search for donors and hospitals"
          required
        />
      </div>
    </form>
  );
};

export default Search;
