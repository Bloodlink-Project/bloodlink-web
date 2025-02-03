"use client"
import React, { PureComponent } from 'react';
import { BarChart, Bar, Rectangle, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
  {
    name: 'Jan',
    Male: 4000,
    Female: 2400,
    amt: 2400,
  },
  {
    name: 'Feb',
    Male: 3000,
    Female: 1398,
    amt: 2210,
  },
  {
    name: 'Mar',
    Male: 2000,
    Female: 7500,
    amt: 2290,
  },
  {
    name: 'Apr',
    Male: 2780,
    Female: 3908,
    amt: 2000,
  },
  {
    name: 'May',
    Male: 1890,
    Female: 4800,
    amt: 2181,
  },
  {
    name: 'Jun',
    Male: 2390,
    Female: 3800,
    amt: 2500,
  },
  {
    name: 'Jul',
    Male: 3490,
    Female: 4300,
    amt: 2100,
    },
  {
    name: 'Aug',
    Male: 3000,
    Female: 1398,
    amt: 2210,
  },
  {
    name: 'Sep',
    Male: 2000,
    Female: 7500,
    amt: 2290,
  },
  {
    name: 'Oct',
    Male: 2780,
    Female: 3908,
    amt: 2000,
  },
  {
    name: 'Nov',
    Male: 1890,
    Female: 4800,
    amt: 2181,
  },
  {
    name: 'Dec',
    Male: 2390,
    Female: 3800,
    amt: 2500,
  },
];

export default class BarGraph extends PureComponent {
  static demoUrl = 'https://codesandbox.io/p/sandbox/simple-bar-chart-72d7y5';

  render() {
    return (
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          width={500}
          height={300}
          data={data}
          margin={{
            top: 5,
            right: 10,
            left: 10,
            bottom: 5,
          }}
        >
          <CartesianGrid stroke="#EFF1F3" strokeDasharray="0 0" horizontal={true} vertical={false} />
          <XAxis dataKey="name" style={{ fontSize: '0.8rem' }}/>
          <YAxis style={{ fontSize: '0.8rem' }}/>
          <Tooltip contentStyle={{ fontSize: '0.8rem' }} />
          <Legend wrapperStyle={{ fontSize: '0.8rem' }}/>
          <Bar dataKey="Male" fill="#0095FF" activeBar={<Rectangle fill="gold"  />} />
          <Bar dataKey="Female" fill="#00E096" activeBar={<Rectangle fill="#4d4a98"  />} />
        </BarChart>
      </ResponsiveContainer>
    );
  }
}
