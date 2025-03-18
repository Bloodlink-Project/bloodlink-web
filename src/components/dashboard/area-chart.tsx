'use client';
import React, { PureComponent } from 'react';
import {
  AreaChart,
  Area,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

const data = [
  {
    name: 'Jan',
    'Last Month': 4000,
    'This Month': 2400,
    amt: 2400,
  },
  {
    name: 'Feb',
    'Last Month': 3000,
    'This Month': 1398,
    amt: 2210,
  },
  {
    name: 'Mar',
    'Last Month': 2000,
    'This Month': 7500,
    amt: 2290,
  },
  {
    name: 'Apr',
    'Last Month': 2780,
    'This Month': 3908,
    amt: 2000,
  },
  {
    name: 'May',
    'Last Month': 1890,
    'This Month': 4800,
    amt: 2181,
  },
  {
    name: 'Jun',
    'Last Month': 2390,
    'This Month': 3800,
    amt: 2500,
  },
  {
    name: 'Jul',
    'Last Month': 3490,
    'This Month': 4300,
    amt: 2100,
  },
  {
    name: 'Aug',
    'Last Month': 3000,
    'This Month': 1398,
    amt: 2210,
  },
  {
    name: 'Sep',
    'Last Month': 2000,
    'This Month': 7500,
    amt: 2290,
  },
  {
    name: 'Oct',
    'Last Month': 2780,
    'This Month': 3908,
    amt: 2000,
  },
  {
    name: 'Nov',
    'Last Month': 1890,
    'This Month': 4800,
    amt: 2181,
  },
  {
    name: 'Dec',
    'Last Month': 2390,
    'This Month': 3800,
    amt: 2500,
  },
];

export default class AreaGraph extends PureComponent {
  static demoUrl =
    'https://codesandbox.io/p/sandbox/stacked-area-chart-forked-5yjhcs';

  render() {
    return (
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          width={500}
          height={400}
          data={data}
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
            dataKey="Last Month"
            stackId="1"
            stroke="#05C283"
            fill="url(#lastMonthGradient)"
            strokeWidth={3}
          />
          <Area
            type="monotone"
            dataKey="This Month"
            stackId="1"
            stroke="#0095FF"
            fill="url(#thisMonthGradient)"
            strokeWidth={3}
          />
        </AreaChart>
      </ResponsiveContainer>
    );
  }
}
