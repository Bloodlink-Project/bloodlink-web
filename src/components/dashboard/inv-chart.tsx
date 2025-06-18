'use client';
import { useBloodUnitListQuery } from '@/lib/api/blood-unit/blood-unit.api';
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

export default function InvGraph() {
  const user = useAppSelector((state) => state.auth.user);

  const { data: units } = useBloodUnitListQuery(
    {
      current_bloodbank_id__eq: user?.region?.id ?? '',
      join_by_and: true,
    },
    {
      skip: !user,
    }
  );

  const chartData = useMemo(() => {
    if (!units?.items) return [];

    const bloodMap: Record<string, { '+': number; '-': number }> = {
      A: { '+': 0, '-': 0 },
      B: { '+': 0, '-': 0 },
      AB: { '+': 0, '-': 0 },
      O: { '+': 0, '-': 0 },
    };

    for (const unit of units?.items ?? []) {
      const bloodType = unit?.donation?.blood_group as string;
      const match = bloodType.match(/^(A|B|AB|O)([+-])$/);

      if (match) {
        const [, type, rh] = match;
        bloodMap[type][rh as '+' | '-'] += unit.quantity;
      }
    }

    return Object.entries(bloodMap).map(([type, values]) => ({
      name: type,
      '+': values['+'],
      '-': values['-'],
      amt: Math.max(values['+'], values['-']),
    }));
  }, [units]);

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        width={500}
        height={300}
        data={chartData}
        margin={{
          top: 5,
          right: 15,
          left: 0,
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
        <YAxis
          style={{ fontSize: '0.8rem' }}
          tickFormatter={(v) => `${v} ml`}
        />
        <Tooltip contentStyle={{ fontSize: '0.8rem' }} />
        <Legend wrapperStyle={{ fontSize: '0.8rem' }} />
        <Bar dataKey="+" fill="#4AB58E" activeBar={<Rectangle fill="gold" />} />
        <Bar
          dataKey="-"
          fill="#FFCF00"
          activeBar={<Rectangle fill="#4d4a98" />}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
