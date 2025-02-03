import React from 'react';

interface Campaign {
  id: string;
  name: string;
  date: string;
  donations: number;
  location: string;
}

interface RecentCampaignsProps {
  title: string;
}

const RecentCampaigns: React.FC<RecentCampaignsProps> = (props) => {
  const campaigns: Campaign[] = [
    {
      id: '01',
      name: 'Home Decor Range',
      date: 'Sept 6,2025',
      donations: 450,
      location: 'Shewa',
    },
    {
      id: '02',
      name: "Disney Princess Pink Bag 18'",
      date: 'Sept 6,2025',
      donations: 2900,
      location: 'Shewa',
    },
    {
      id: '03',
      name: 'Bathroom Essentials',
      date: 'Sept 6,2025',
      donations: 1800,
      location: 'Shewa',
    },
    {
      id: '04',
      name: 'Apple Smartwatches',
      date: 'Sept 6,2025',
      donations: 250,
      location: 'Shewa',
    },
  ];

  const getDonationStyle = (donations: number) => {
    if (donations > 2000) return 'green-500';
    if (donations > 1000) return 'purple-500';
    return 'sky-500';
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 w-full">
      <h2 className="text-xl font-semibold mb-4">{props.title}</h2>
      <table className="w-full border-collapse">
        <thead>
          <tr className="text-left text-[#96A5B8] font-thin text-xs">
            <th className="py-2 font-thin">#</th>
            <th className="py-2 font-thin">Name</th>
            <th className="py-2 font-thin">Date</th>
            <th
              className={
                props.title === 'Recent Campaigns' ? 'py-2 font-thin' : 'hidden'
              }
            >
              Donations
            </th>
            <th className="py-2 font-thin">Location</th>
          </tr>
        </thead>
        <tbody>
          {campaigns.map((campaign) => (
            <tr key={campaign.id} className="border-b border-secondary text-xs">
              <td className="py-4 pr-7">{campaign.id}</td>
              <td className="py-4 pr-7">{campaign.name}</td>
              <td className="py-4 pr-7">{campaign.date}</td>
              <td
                className={
                  props.title === 'Recent Campaigns'
                    ? `py-2 pr-10 text-${getDonationStyle(campaign.donations)}`
                    : 'hidden'
                }
              >
                <div
                  className={`border-${getDonationStyle(
                    campaign.donations
                  )} p-2 bg-${getDonationStyle(
                    campaign.donations
                  )} bg-opacity-20`}
                >
                  {campaign.donations}
                </div>
              </td>

              <td className="py-4">{campaign.location}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RecentCampaigns;
