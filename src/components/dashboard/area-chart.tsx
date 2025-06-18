'use client';
import { useBloodRequestListQuery } from '@/lib/api/blood-request/blood-request.api';
import { useAppSelector } from '@/lib/hooks';
import React, { useMemo } from 'react';
import {
  AreaChart,
  Area,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

export default function AreaGraph() {
  const user = useAppSelector((state) => state.auth.user);
  const { data: requests } = useBloodRequestListQuery(
    {
      ordering: '-created_at',
    },
    {
      skip: !user,
    }
  );

  const chartData = useMemo(() => {
    if (!requests?.items) return [];

    // Initialize summary for each month
    const summary = Array.from({ length: 12 }, (_, i) => ({
      name: MONTHS[i],
      'Full Filled': 0,
      'Not Full Filled': 0,
      amt: 0,
    }));

    for (const request of requests?.items ?? []) {
      const date = new Date(request.created_at ?? request.due_date);
      const monthIndex = date.getMonth(); // Jan = 0, Dec = 11

      if (request.status === 'Approved') {
        summary[monthIndex]['Full Filled'] += 1;
      } else {
        summary[monthIndex]['Not Full Filled'] += 1;
      }

      summary[monthIndex].amt =
        summary[monthIndex]['Full Filled'] +
        summary[monthIndex]['Not Full Filled'];
    }

    return summary;
  }, [requests]);
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart
        width={500}
        height={400}
        data={chartData}
        margin={{
          top: 10,
          right: 30,
          left: 0,
          bottom: 10,
        }}
      >
        <defs>
          <linearGradient
            id="lastMonthGradient"
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="5%" stopColor="#00E096" />
            <stop offset="95%" stopColor="#FFFFFF" />
          </linearGradient>
          <linearGradient
            id="thisMonthGradient"
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="5%" stopColor="#009DFF" />
            <stop offset="95%" stopColor="#FFFFFF" />
          </linearGradient>
        </defs>
        <CartesianGrid
          stroke="#EFF1F3"
          strokeDasharray="0 0"
          horizontal={true}
          vertical={false}
        />
        <Tooltip contentStyle={{ fontSize: '0.8rem' }} />
        <Legend wrapperStyle={{ fontSize: '0.8rem' }} />
        <Area
          type="monotone"
          dataKey="Full Filled"
          stackId="Not Full Filled"
          stroke="#05C283"
          fill="url(#lastMonthGradient)"
          strokeWidth={3}
        />
        <Area
          type="monotone"
          dataKey="Not Full Filled"
          stackId="1"
          stroke="#0095FF"
          fill="url(#thisMonthGradient)"
          strokeWidth={3}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
