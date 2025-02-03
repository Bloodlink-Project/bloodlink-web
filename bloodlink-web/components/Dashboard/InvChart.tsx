"use client"
import React, { PureComponent } from 'react';
import { BarChart, Bar, Rectangle, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
  {
    name: 'A',
    "+": 400,
    "-": 240,
    amt: 240,
  },
  {
    name: 'B',
    "+": 300,
    "-": 139,
    amt: 221,
  },
  {
    name: 'AB',
    "+": 200,
    "-": 350,
    amt: 220,
  },
  {
    name: 'O',
    "+": 278,
    "-": 398,
    amt: 200,
  },
];

export default class InvGraph extends PureComponent {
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
            right: 15,
            left: 0,
            bottom: 5,
          }}
        >
          <CartesianGrid stroke="#EFF1F3" strokeDasharray="0 0" horizontal={true} vertical={false} />
          <XAxis dataKey="name" style={{ fontSize: '0.8rem' }}/>
          <YAxis style={{ fontSize: '0.8rem' }}/>
          <Tooltip contentStyle={{ fontSize: '0.8rem' }} />
          <Legend wrapperStyle={{ fontSize: '0.8rem' }} />
          <Bar dataKey="+" fill="#4AB58E" activeBar={<Rectangle fill="gold"  />} />
          <Bar dataKey="-" fill="#FFCF00" activeBar={<Rectangle fill="#4d4a98"  />} />
        </BarChart>
      </ResponsiveContainer>
    );
  }
}
