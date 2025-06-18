'use client';
import { useDonationListQuery } from '@/lib/api/donation/donation.api';
import { useAppSelector } from '@/lib/hooks';
import React, { useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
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

export default function LineGraph() {
  const user = useAppSelector((state) => state.auth.user);
  const { data: donations } = useDonationListQuery(
    {
      ordering: '-collection_date',
    },
    {
      skip: !user,
    }
  );

  const chartData = useMemo(() => {
    if (!donations?.items) return [];

    // Initialize 12 months
    const summary = Array.from({ length: 12 }, (_, i) => ({
      name: MONTHS[i],
      quantity: 0,
      amt: 0,
    }));

    for (const donation of donations?.items ?? []) {
      const date = new Date(donation.collection_date);
      const monthIndex = date.getMonth(); // 0 = Jan

      summary[monthIndex].quantity += donation.quantity;
      summary[monthIndex].amt = summary[monthIndex].quantity;
    }

    return summary;
  }, [donations]);

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart
        width={500}
        height={300}
        data={chartData}
        margin={{
          top: 5,
          right: 30,
          left: 5,
          bottom: 5,
        }}
        style={{ background: 'white' }}
      >
        {/* <CartesianGrid strokeDasharray="3 3" fill='white'/> */}
        <CartesianGrid
          stroke="#EFF1F3"
          strokeDasharray="0 0"
          horizontal={true}
          vertical={false}
        />
        <XAxis dataKey="name" style={{ fontSize: '0.8rem' }} />
        <YAxis
          style={{ fontSize: '0.8rem' }}
          tickFormatter={(v) => `${v} ml`}
        />
        <Tooltip contentStyle={{ fontSize: '0.8rem' }} />
        <Legend wrapperStyle={{ fontSize: '0.8rem' }} />
        <Line
          type="monotone"
          dataKey="quantity"
          stroke="#0047FF"
          strokeWidth={3}
          activeDot={{ r: 8 }}
        />
        <Line
          type="monotone"
          dataKey="amt"
          stroke="#EF4444"
          strokeWidth={3}
          activeDot={{ r: 8 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
