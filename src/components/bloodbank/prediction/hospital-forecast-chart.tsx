'use client';
import { Button, Group, Loader, Paper, Text } from '@mantine/core';
import React, { useMemo, useState } from 'react';
import {
  Tooltip,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from 'recharts';

import { Hospital } from '@/lib/schemas/hospital/hospital.schema';
import { BloodGroup } from '@/lib/schemas/common/types';
import { formatDate } from '@/shared/date';
import { IconActivity } from '@tabler/icons-react';
import { useAppSelector } from '@/lib/hooks';

interface HospitalForecastChartProps {
  isLoading?: boolean;
  historicalData: { day: string; demand: number; date: string }[];
  predictedData: {
    day: string;
    demand: number;
    date: string;
    bloodGroups?: Record<string, number>;
  }[];
  handleForecast: (data: {
    hospitalNames: string[];
    hospitals: Hospital[];
  }) => Promise<void>;
}

export default function HospitalForecastChart({
  isLoading,
  historicalData,
  predictedData,
  handleForecast,
}: HospitalForecastChartProps) {
  const user = useAppSelector((state) => state.auth.user);

  const showForecast = predictedData.length > 0;

  const [visibleLines, setVisibleLines] = useState<Record<string, boolean>>({
    // Historical: true,
    Total: true,
    'A+': false,
    'A-': false,
    'B+': false,
    'B-': false,
    'AB+': false,
    'AB-': false,
    'O+': false,
    'O-': false,
  });

  const toggleLine = (key: string) => {
    setVisibleLines((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const combinedChartData = useMemo(() => {
    const combined: {
      day: string;
      date: string;
      historical: number | null;
      predicted: number | null;
      dayIndex: number;
      bloodGroups?: Record<BloodGroup, number>;
    }[] = [];

    if (visibleLines.Historical) {
      // Add historical data
      historicalData.forEach((item, index) => {
        if (index === historicalData.length - 1) {
          combined.push({
            day: item.day,
            date: item.date,
            predicted: item.demand,
            historical: item.demand,
            dayIndex: 1, // +1 to +7
          });
          return;
        }
        combined.push({
          day: item.day,
          date: item.date,
          historical: item.demand,
          predicted: null,
          dayIndex: index - 7, // -7 to -1
        });
      });
    }

    // Add predicted data only if forecast is shown
    if (showForecast) {
      predictedData.forEach((item, index) => {
        combined.push({
          day: item.day,
          date: item.date,
          historical: null,
          predicted: item.demand,
          ...item.bloodGroups,
          dayIndex: index + 1, // +1 to +7
        });
      });
    }

    return combined.sort((a, b) => a.dayIndex - b.dayIndex);
  }, [historicalData, predictedData, showForecast, visibleLines]);

  const handleSubmit = async () => {
    if (handleForecast && user?.hospital) {
      await handleForecast({
        hospitalNames: [user?.hospital?.name],
        hospitals: [user?.hospital],
      });
    }
  };

  return (
    <Paper p="lg" withBorder>
      <Group justify="space-between" mb="md">
        <Text size="lg" fw={600}>
          {user?.hospital?.name} Blood Demand Forecast
        </Text>

        <Button
          leftSection={
            isLoading ? <Loader size="xs" /> : <IconActivity size={16} />
          }
          onClick={handleSubmit}
          disabled={isLoading}
          variant={showForecast ? 'light' : 'filled'}
        >
          {isLoading
            ? 'Computing...'
            : showForecast
            ? 'Forecast Complete'
            : 'Forecast Demand'}
        </Button>
      </Group>

      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={combinedChartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="date"
            tickFormatter={(value: string) => formatDate(value)}
          />
          <YAxis />
          <Tooltip
            formatter={(value, name) => {
              if (value === null) return [null, null];
              return [`${value} units`, name];
            }}
            labelFormatter={(label) => `${label}`}
          />
          <Legend />

          {/* Historical Data Line */}
          {visibleLines.Historical && (
            <Line
              type="monotone"
              dataKey="historical"
              stroke="#2563eb"
              strokeWidth={3}
              dot={{ r: 5 }}
              connectNulls={false}
              name="Historical Demand"
            />
          )}

          {/* Predicted Data Line - Only show if forecast is enabled */}
          {showForecast && visibleLines.Total && (
            <Line
              type="monotone"
              dataKey="predicted"
              stroke="#f59e0b"
              strokeWidth={3}
              strokeDasharray="8 4"
              dot={{ r: 5, fill: '#f59e0b' }}
              connectNulls={false}
              name="Predicted Demand"
            />
          )}

          {/* Per Blood Group */}
          {Object.entries(visibleLines).map(([key, visible]) => {
            if (key === 'demand') return null;
            if (!visible) return null;

            const colors: Record<BloodGroup, string> = {
              'A+': '#e74c3c',
              'A-': '#c0392b',
              'B+': '#3498db',
              'B-': '#2980b9',
              'AB+': '#9b59b6',
              'AB-': '#8e44ad',
              'O+': '#e67e22',
              'O-': '#d35400',
            };

            return (
              <Line
                key={key}
                type="monotone"
                dataKey={key}
                name={`${key}`}
                stroke={colors[key as BloodGroup]}
                strokeWidth={2}
                dot={false}
              />
            );
          })}
        </LineChart>
      </ResponsiveContainer>

      <Group justify="space-between" mt="md">
        <Group gap="lg">
          {Object.keys(visibleLines).map((key) => (
            <Text
              key={key}
              size="sm"
              style={{
                cursor: 'pointer',
                color: visibleLines[key] ? '#c72101' : '#9ca3af',
              }}
              onClick={() => toggleLine(key)}
            >
              {key} {visibleLines[key] ? '✓' : '✗'}
            </Text>
          ))}
        </Group>
      </Group>
    </Paper>
  );
}
