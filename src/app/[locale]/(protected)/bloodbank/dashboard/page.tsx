'use client';
import { useRouter } from '@/i18n/navigations';
import { useBloodRequestListQuery } from '@/lib/api/blood-request/blood-request.api';
import { useDonationCentersListQuery } from '@/lib/api/donation-centers/donation-centers.api';
import { useDonationListQuery } from '@/lib/api/donation/donation.api';
import { useDonorListQuery } from '@/lib/api/donor/donor.api';
import { useGetHospitalsQuery } from '@/lib/api/hospital/hospital.api';
import { useTransfusionListQuery } from '@/lib/api/transfusion/transfusion.api';
import { useAppSelector } from '@/lib/hooks';
import { HospitalAccountStatus } from '@/lib/schemas/common/types';
import { timeAgo } from '@/shared/date';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import React from 'react';

const AreaGraph = dynamic(() => import('@/components/dashboard/area-chart'), {
  ssr: false,
});
const BarGraph = dynamic(() => import('@/components/dashboard/bar-chart'), {
  ssr: false,
});
const InvGraph = dynamic(() => import('@/components/dashboard/inv-chart'), {
  ssr: false,
});
const LineGraph = dynamic(() => import('@/components/dashboard/line-chart'), {
  ssr: false,
});
// const PieGraph = dynamic(() => import('@/components/dashboard/pie-chart'), {
//   ssr: false,
// });
// const RecentCampaigns = dynamic(
//   () => import('@/components/dashboard/rec-camp'),
//   {
//     ssr: false,
//   }
// );

const Dashboard = () => {
  const user = useAppSelector((state) => state.auth.user);

  const { data: requests } = useBloodRequestListQuery(
    {
      ordering: '-created_at',
    },
    {
      skip: !user,
    }
  );

  const { data: centers } = useDonationCentersListQuery(undefined, {
    skip: !user,
  });

  const { data: donations } = useDonationListQuery(undefined, {
    skip: !user,
  });

  const { data: transfusions } = useTransfusionListQuery(undefined, {
    skip: !user,
  });

  const { data: donors } = useDonorListQuery(undefined, {
    skip: !user,
  });

  const { data: hospitals } = useGetHospitalsQuery(
    { status__eq: HospitalAccountStatus.PENDING },
    {
      skip: !user,
    }
  );

  const router = useRouter();

  return (
    <div className="flex overflow-hidden">
      {/* Main Content */}
      <div className="px-5 bg-[#F9FAFB] text-[#05004E] h-fit py-10 w-full">
        <div className="flex items-center justify-center gap-4 mx-2">
          <div className="flex flex-col items-start bg-white w-full px-3 py-5 rounded-lg shadow-md shadow-[#EEEEEE]">
            <h1 className="font-semibold">Stats</h1>
            <p className="font-thin text-xs pb-5">Summary</p>
            <div className="flex items-center w-full justify-between">
              <div className="flex items-center justify-between gap-3">
                <div className="flex flex-col items-start bg-[#FFE2E5] px-3 py-5 rounded-lg gap-1 transition-all duration-300 ease-in-out hover:scale-105">
                  <div className="bg-[#FA5A7D] rounded-full p-2 mb-1 transition-all duration-300 ease-in-out hover:scale-110">
                    <Image
                      src="/bloodbagicon.png"
                      width={15}
                      height={10}
                      alt="This is an icon"
                    />
                  </div>
                  <h1 className="font-semibold text-lg">
                    {donations?.search_options?.total_count ??
                      donations?.items?.length ??
                      0}
                    +
                  </h1>
                  <p className="text-sm">Blood Donations</p>
                  <p className="text-[#4079ED] text-xs">
                    <span className="text-[#3CD856]"></span> collected
                  </p>
                </div>

                <div className="flex flex-col items-start bg-[#E8F3FF] px-3 py-5 rounded-lg gap-1 transition-all duration-300 ease-in-out hover:scale-105">
                  <div className="bg-[#2064F1] rounded-full p-2 mb-1 transition-all duration-300 ease-in-out hover:scale-110">
                    <Image
                      src="/locicon.png"
                      width={15}
                      height={10}
                      alt="This is an icon"
                    />
                  </div>
                  <h1 className="font-semibold text-lg">
                    {centers?.search_options?.total_count ??
                      centers?.items?.length ??
                      0}
                  </h1>
                  <p className="text-sm">Active sites</p>
                  <p className="text-[#4079ED] text-xs">
                    <span className="text-[#3CD856]"></span> collecting blood
                  </p>
                </div>

                <div className="flex flex-col items-start bg-[#DCFCE7] px-3 py-5 rounded-lg gap-1 transition-all duration-300 ease-in-out hover:scale-105">
                  <div className="bg-[#3CD856] rounded-full p-2 mb-1 transition-all duration-300 ease-in-out hover:scale-110">
                    <Image
                      src="/reqicon.png"
                      width={15}
                      height={10}
                      alt="This is an icon"
                    />
                  </div>
                  <h1 className="font-semibold text-lg">
                    {requests?.search_options?.total_count ??
                      requests?.items?.length ??
                      0}
                  </h1>
                  <p className="text-sm">Blood Requests</p>
                  <p className="text-[#4079ED] text-xs">
                    <span className="text-[#DD2804]"></span> received
                  </p>
                </div>

                <div className="flex flex-col items-start bg-[#F3E8FF] px-3 py-5 rounded-lg gap-1 transition-all duration-300 ease-in-out hover:scale-105">
                  <div className="bg-[#BF83FF] rounded-full p-2 mb-1 transition-all duration-300 ease-in-out hover:scale-110">
                    <Image
                      src="/uniticon.png"
                      width={15}
                      height={10}
                      alt="This is an icon"
                    />
                  </div>
                  <h1 className="font-semibold text-lg">
                    {transfusions?.search_options?.total_count ??
                      transfusions?.items?.length ??
                      0}
                    <span className="font-thin text-sm"> Units</span>
                  </h1>
                  <p className="text-sm">Transfused Blood</p>
                  <p className="text-[#4079ED] text-xs">
                    <span className="text-[#3CD856]"></span> by hospitals
                  </p>
                </div>

                <div className="flex flex-col items-start bg-[#FFF4DE] px-3 py-5 rounded-lg gap-1 transition-all duration-300 ease-in-out hover:scale-105">
                  <div className="bg-[#FF947A] rounded-full p-2 mb-1 transition-all duration-300 ease-in-out hover:scale-110">
                    <Image
                      src="/donoricon.png"
                      width={15}
                      height={10}
                      alt="This is an icon"
                    />
                  </div>
                  <h1 className="font-semibold text-lg">
                    {donors?.search_options?.total_count ??
                      donors?.items?.length ??
                      0}
                  </h1>
                  <p className="text-sm">Donors</p>
                  <p className="text-[#4079ED] text-xs">
                    <span className="text-[#3CD856]"></span> registered and
                    donate
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#FF2A00] rounded-full p-3 bg-opacity-70 transition-all duration-300 ease-in-out hover:scale-110 inset-1.5">
            <div className="flex flex-col items-center justify-center bg-white p-2 rounded-full w-44 h-44 shadow-2xl inset-0.5">
              <h1 className="font-semibold text-4xl">
                {hospitals?.search_options?.total_count ??
                  hospitals?.items?.length ??
                  0}
              </h1>
              <p>New Hospitals</p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-4 mx-2 ">
          <div className="bg-white flex flex-col items-start justify-start rounded-lg shadow-md w-1/3 mt-5 h-64 gap-2 p-6">
            <h1 className="font-semibold">Latest requests</h1>
            {requests?.items?.slice(0, 3)?.map((request, index) => (
              <div
                onClick={() => {
                  router.push(`/bloodbank/blood-requests/detail/${request.id}`);
                }}
                key={request.id}
                className="flex w-full items-center justify-between gap-2 bg-[#FFE2E5] pt-2 pr-2 pb-2 rounded-lg transition-all duration-300 ease-in-out hover:scale-110"
              >
                <div className="flex gap-2 items-center">
                  <div
                    className={`${
                      ['bg-[#FA5A7D]', 'bg-[#2064F1]', 'bg-[#3CD856]'][
                        index % 3
                      ]
                    } h-10 w-2 rounded-tr-lg rounded-br-lg`}
                  ></div>
                  <p className="pr-16 text-sm">{request?.hospital?.name}</p>
                </div>
                <p className="text-xs text-[#7B91B0]">
                  {timeAgo(request?.created_at ?? new Date())}
                </p>
              </div>
            ))}
          </div>
          <div className="bg-white flex flex-col items-start justify-center rounded-lg shadow-md w-2/3 mt-5 pt-5  h-64 gap-3">
            <h1 className="font-semibold pl-4">Donation insights</h1>
            <div className="w-full h-full">
              <LineGraph />
            </div>
          </div>
        </div>

        <div className="mx-3 bg-white mt-10 rounded-lg shadow-md p-5">
          <h1 className="font-semibold pl-6">Total donors</h1>
          <div className="w-full h-80">
            <BarGraph />
          </div>
        </div>

        <div className="flex items-center mx-3 gap-4">
          <div className="bg-white mt-10 rounded-lg shadow-md py-5 pl-6 w-1/2">
            <h1 className="font-semibold">Request fulfillment</h1>
            <div className="w-full h-60">
              <AreaGraph />
            </div>
          </div>

          <div className="bg-white mt-10 rounded-lg shadow-md py-5 w-1/2">
            <h1 className="font-semibold pl-6">Inventory Analytics</h1>
            <div className="w-full h-60">
              <InvGraph />
            </div>
          </div>

          {/* <div className="bg-white mt-10 rounded-lg shadow-md py-5 w-fit">
            <h1 className="font-semibold pl-6">Inventory Analytics</h1>
            <div className="w-[250px] h-60 z-20">
              <PieGraph />
            </div>
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
