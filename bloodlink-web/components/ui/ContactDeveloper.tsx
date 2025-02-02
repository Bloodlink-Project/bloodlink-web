import React from "react";
import Image from "next/image";

function ContactDeveloper() {
  return (
    <div className="flex flex-col items-center gap-4 text-center font-thin">
      <Image
        src="/ContactDeveloper.png"
        alt="Developer"
        width={50}
        height={50}
      />
      <h1 className="text-2xl font-medium">Hi, User </h1>
      <p className="text-sm text-[#737791]">Spot any bugs or have feedback?</p>
      <button className="bg-[#DD2804] text-white p-3 rounded-lg font-semibold text-sm">
        Contact Developer
      </button>
      <p className="text-sm text-[#737791]">Made to save lives</p>
    </div>
  );
}

export default ContactDeveloper;
