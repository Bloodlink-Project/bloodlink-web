import React from "react";
import { Table } from "@/components/data-tables/table";

interface DonationCenter {
  id: number;
  status: string;
  name: string;
  location: string;
  operationTime: string;
  date: string;
}
type donationCenters = DonationCenter[];
export default function DonationCentersDetail() {
  
  const donationCenters: donationCenters = [
    {
      id: 1,
      status: "Open",
      name: "Blood Donation Center A",
      location: "Location A",
      operationTime: "9 AM - 5 PM",
      date: "2023-10-01",
    },
    {
      id: 2,
      status: "Closed",
      name: "Blood Donation Center B",
      location: "Location B",
      operationTime: "10 AM - 6 PM",
      date: "2023-10-02",
    },
  ];
  return (
    <Table
      total={donationCenters.length}
      data={donationCenters}
      config={{
        showNewButton: false,
        baseUrl: "bloodbank/donation-centers",
        primaryColumn: [{ label: "Status", value: "status" }],
        showActionColumn: true,
        columns: [
          {
            accessor: "status",
            title: "Status",
            sortable: true,
            render: (value) => (
              <p
                className={`font-semibold ${
                  value.status === "Open" ? "text-[#22BBE4]" : "text-[#ED2222]"
                }`}
              >
                <span
                  className={`inline-block w-3 h-3 rounded-full mr-2 ${
                    value.status === "Open"
                      ? "bg-[radial-gradient(circle_at_center,#05FFE1,#23D4CC,#4C9AAF)]"
                      : "bg-[radial-gradient(circle_at_center,#FF0505,#D42323,#AF4C4C)]"
                  }`}
                ></span>
                {value.status}
              </p>
            ),
          },
          { accessor: "name", title: "Donation Center Name", sortable: true },
          { accessor: "location", title: "Location", sortable: true },
          {
            accessor: "operationTime",
            title: "Operation Time",
            sortable: true,
          },
          { accessor: "date", title: "Date", sortable: true },
        ],
      }}
    />
  );
}
