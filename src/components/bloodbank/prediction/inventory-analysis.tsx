'use client';

import React, { useEffect } from 'react';
import { getInventoryByBloodGroup, getStatusInfo } from './utils';
import {
  Alert,
  Card,
  Grid,
  Group,
  Paper,
  Progress,
  Stack,
  Text,
  ThemeIcon,
} from '@mantine/core';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { IconAlertTriangle } from '@tabler/icons-react';
import { useLazyBloodUnitListQuery } from '@/lib/api/blood-unit/blood-unit.api';
import { OwningEntityType } from '@/lib/schemas/common/types';
import { useAppSelector } from '@/lib/hooks';

interface InventoryAnalysisProps {
  hospitalData: {
    id: string;
    name: string;
    location: string;
    bloodGroups: {
      'A+'?: number;
      'A-'?: number;
      'B+'?: number;
      'B-'?: number;
      'AB+'?: number;
      'AB-'?: number;
      'O+'?: number;
      'O-'?: number;
    };
    dailyDemand: {
      day: string;
      'A+'?: number;
      'A-'?: number;
      'B+'?: number;
      'B-'?: number;
      'AB+'?: number;
      'AB-'?: number;
      'O+'?: number;
      'O-'?: number;
    }[];
  };
}

export default function InventoryAnalysis({
  hospitalData,
}: InventoryAnalysisProps) {
  const user = useAppSelector((state) => state.auth.user);
  const [trigger, { data: hospitalInventory }] = useLazyBloodUnitListQuery();

  useEffect(() => {
    if (hospitalData?.id && user) {
      trigger({
        current_location_type__eq: OwningEntityType.HOSPITAL,
        current_hospital_id__eq: hospitalData?.id,
        expiry_date__gt: new Date().toISOString(),
        join_by_and: true,
      });
    }
  }, [hospitalData, trigger, user]);

  const availableInventory = hospitalInventory?.items || [];

  console.log(availableInventory, '<<<', hospitalData?.id);

  const analysisData = Object.entries(hospitalData.bloodGroups).map(
    ([bloodGroup, demand]) => {
      const available = getInventoryByBloodGroup(
        availableInventory,
        bloodGroup
      );
      const statusInfo = getStatusInfo(demand || 0, available);

      return {
        bloodGroup,
        demand: demand || 0,
        available,
        difference: available - (demand || 0),
        percentage: demand ? (available / demand) * 100 : 100,
        ...statusInfo,
      };
    }
  );

  const chartData = analysisData.map((item) => ({
    bloodGroup: item.bloodGroup,
    demand: item.demand,
    available: item.available,
    difference: item.difference,
  }));

  return (
    <Paper p="md" withBorder>
      <Stack gap="md">
        <Text size="lg" fw={600} mb="sm">
          Blood Inventory Analysis - {hospitalData.name}
        </Text>

        {/* Summary Cards */}
        <Grid>
          {analysisData.map((item) => (
            <Grid.Col span={3} key={item.bloodGroup}>
              <Card withBorder p="sm" h="100%">
                <Stack gap="xs" align="center">
                  <Group gap="xs" align="center">
                    <ThemeIcon size="sm" color={item.color} variant="light">
                      <item.icon size={12} />
                    </ThemeIcon>
                    <Text fw={600} size="sm">
                      {item.bloodGroup}
                    </Text>
                  </Group>

                  <Text size="xs" c="dimmed" ta="center">
                    {item.label}
                  </Text>

                  <Group gap="xs" align="center">
                    <Text size="xs" c="blue">
                      Available: {item.available}
                    </Text>
                    <Text size="xs" c="gray">
                      Demand: {item.demand}
                    </Text>
                  </Group>

                  <Progress
                    value={Math.min(item.percentage, 100)}
                    color={item.color}
                    size="sm"
                    w="100%"
                  />

                  <Text
                    size="xs"
                    c={item.difference >= 0 ? 'green' : 'red'}
                    fw={500}
                  >
                    {item.difference >= 0 ? '+' : ''}
                    {item.difference}
                  </Text>
                </Stack>
              </Card>
            </Grid.Col>
          ))}
        </Grid>

        {/* Chart */}
        <Paper withBorder p="md">
          <Text size="md" fw={500} mb="md">
            Forecasted Demand vs Available Blood Units
          </Text>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={chartData}
              margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="bloodGroup" />
              <YAxis />
              <Tooltip
                formatter={(value: number, name: string) => [value, name]}
              />
              <Legend />
              <Bar dataKey="demand" fill="#ff6b6b" name="Demand" />
              <Bar dataKey="available" fill="#51cf66" name="Available" />
              <ReferenceLine y={0} stroke="#000" strokeDasharray="2 2" />
            </BarChart>
          </ResponsiveContainer>
        </Paper>

        {/* Alerts for Critical Items */}
        {analysisData.filter(
          (item) => item.status === 'deficit' && item.percentage < 50
        ).length > 0 && (
          <Alert
            icon={<IconAlertTriangle size={16} />}
            title="Critical Blood Shortage"
            color="red"
            variant="light"
          >
            <Text size="sm">
              The following blood groups are critically low:{' '}
              {analysisData
                .filter(
                  (item) => item.status === 'deficit' && item.percentage < 50
                )
                .map((item) => item.bloodGroup)
                .join(', ')}
            </Text>
          </Alert>
        )}
      </Stack>
    </Paper>
  );
}
