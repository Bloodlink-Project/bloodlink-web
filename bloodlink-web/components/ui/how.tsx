import React from 'react';

const HowItWorks = () => {
  return (
    <div className="flex flex-col items-center px-5 lg:px-20 py-10">
      <h1 className="text-2xl lg:text-4xl font-bold mb-10">How Does It Work?</h1>
      <div className="flex flex-col lg:flex-row items-start gap-10">
        {/* Step 1 */}
        <div className="flex items-start">
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-[#B5432A] text-white flex items-center justify-center rounded-full text-lg font-bold">
              1
            </div>
            <div className="h-full w-1 bg-[#B5432A]"></div>
          </div>
          <div className="ml-5">
            <h2 className="font-bold text-lg">Sign up/ Log in</h2>
            <p className="text-sm text-gray-600">Create an account or log in to your existing account.</p>
          </div>
        </div>

        {/* Step 2 */}
        <div className="flex items-start">
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-[#B5432A] text-white flex items-center justify-center rounded-full text-lg font-bold">
              2
            </div>
          </div>
          <div className="ml-5">
            <h2 className="font-bold text-lg">Donors</h2>
            <p className="text-sm text-gray-600">Track donations and save lives.</p>
            <h2 className="font-bold text-lg mt-5">Hospitals</h2>
            <p className="text-sm text-gray-600">Forecast needs and manage inventory.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;
