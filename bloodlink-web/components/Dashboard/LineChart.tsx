"use client"
import React, { PureComponent } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
  {
    name: 'Jan',
    Regular: 4000,
    New: 2400,
    amt: 2400,
  },
  {
    name: 'Feb',
    Regular: 3000,
    New: 1398,
    amt: 2210,
  },
  {
    name: 'Mar',
    Regular: 2000,
    New: 9800,
    amt: 2290,
  },
  {
    name: 'Apr',
    Regular: 2780,
    New: 3908,
    amt: 2000,
  },
  {
    name: 'May',
    Regular: 1890,
    New: 4800,
    amt: 2181,
  },
  {
    name: 'Jun',
    Regular: 2390,
    New: 3800,
    amt: 2500,
  },
  {
    name: 'Jul',
    Regular: 3490,
    New: 4300,
    amt: 2100,
    },
  {
    name: 'Aug',
    Regular: 3000,
    New: 1398,
    amt: 2210,
  },
  {
    name: 'Sep',
    Regular: 2000,
    New: 9800,
    amt: 2290,
  },
  {
    name: 'Oct',
    Regular: 2780,
    New: 3908,
    amt: 2000,
  },
  {
    name: 'Nov',
    Regular: 1890,
    New: 4800,
    amt: 2181,
  },
  {
    name: 'Dec',
    Regular: 2390,
    New: 3800,
    amt: 2500,
  },
];

export default class LineGraph extends PureComponent {
  static demoUrl = 'https://codesandbox.io/p/sandbox/line-chart-width-xaxis-padding-8v7952';

  render() {
      return (
              
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          width={500}
          height={300}
          data={data}
          margin={{
              top: 5,
              right: 30,
              left: 5,
              bottom: 5,
            }}
            style={{ background: 'white' }} 
            >
                  {/* <CartesianGrid strokeDasharray="3 3" fill='white'/> */}
          <CartesianGrid stroke="#EFF1F3" strokeDasharray="0 0" horizontal={true} vertical={false} />
          <XAxis dataKey="name" style={{ fontSize: '0.8rem' }} />
          <YAxis style={{ fontSize: '0.8rem' }} />
          <Tooltip contentStyle={{ fontSize: '0.8rem' }} />
          <Legend wrapperStyle={{ fontSize: '0.8rem' }}/>
          <Line type="monotone" dataKey="Regular" stroke="#0047FF" strokeWidth={3} activeDot={{ r: 8 }} />
          <Line type="monotone" dataKey="New" stroke="#EF4444" strokeWidth={3} activeDot={{ r: 8 }} />
        </LineChart>
      </ResponsiveContainer>
    );
  }
}
