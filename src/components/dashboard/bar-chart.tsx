'use client';
import { useDonorListQuery } from '@/lib/api/donor/donor.api';
import { useAppSelector } from '@/lib/hooks';
import React, { useMemo } from 'react';
import {
  BarChart,
  Bar,
  Rectangle,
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

export default function BarGraph() {
  const user = useAppSelector((state) => state.auth.user);
  const { data: donors } = useDonorListQuery(
    {
      ordering: '-created_at',
    },
    {
      skip: !user,
    }
  );

  const chartData = useMemo(() => {
    if (!donors) return [];

    const summary = Array.from({ length: 12 }, (_, i) => ({
      name: MONTHS[i],
      Male: 0,
      Female: 0,
      amt: 0,
    }));

    for (const donor of donors?.items ?? []) {
      const date = new Date(donor.created_at);
      const monthIndex = date.getMonth(); // 0 = Jan

      const gender = (donor as any).gender ?? 'Male';

      if (gender === 'Male') {
        summary[monthIndex].Male += 1;
      } else if (gender === 'Female') {
        summary[monthIndex].Female += 1;
      }

      summary[monthIndex].amt =
        summary[monthIndex].Male + summary[monthIndex].Female;
    }

    return summary;
  }, [donors]);

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        width={500}
        height={300}
        data={chartData}
        margin={{
          top: 5,
          right: 10,
          left: 10,
          bottom: 5,
        }}
      >
        <CartesianGrid
          stroke="#EFF1F3"
          strokeDasharray="0 0"
          horizontal={true}
          vertical={false}
        />
        <XAxis dataKey="name" style={{ fontSize: '0.8rem' }} />
        <YAxis style={{ fontSize: '0.8rem' }} />
        <Tooltip contentStyle={{ fontSize: '0.8rem' }} />
        <Legend wrapperStyle={{ fontSize: '0.8rem' }} />
        <Bar
          dataKey="Male"
          fill="#0095FF"
          activeBar={<Rectangle fill="gold" />}
        />
        <Bar
          dataKey="Female"
          fill="#00E096"
          activeBar={<Rectangle fill="#4d4a98" />}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
