'use client';

import BloodUnitList from '@/components/bloodbank/blood-units/blood-unit-list';
import DetailHeader from '@/components/common/detail-header';
import { CustomTable } from '@/components/data-tables/tableWithOutSearch';
import { columns, mockInventory } from '@/mock/inventory';
import {
  Stack,
  Tabs,
  Paper,
  Title,
  Text,
  Group,
  Button,
  Badge,
} from '@mantine/core';
import {
  IconChevronDown,
  IconChevronUp,
  IconList,
  IconTable,
} from '@tabler/icons-react';
import { useState } from 'react';

export default function Inventory() {
  const [activeTab, setActiveTab] = useState<string | null>('summary');
  const [selectedBloodType, setSelectedBloodType] = useState<string | null>(
    null
  );
  const [expandedView, setExpandedView] = useState(false);

  const getFilteredUnits = () => {
    if (!selectedBloodType) return null;
    return `Showing detailed units for ${selectedBloodType}`;
  };

  return (
    <Stack gap="xl">
      <DetailHeader
        config={{
          title: 'Blood Component Inventory',
          subTitle:
            'Monitor and manage processed blood units derived from donations',
        }}
      />

      <Tabs value={activeTab} onChange={setActiveTab}>
        <Tabs.List mb="lg">
          <Tabs.Tab value="summary" leftSection={<IconTable size={16} />}>
            Inventory Summary
          </Tabs.Tab>
          <Tabs.Tab
            value="details"
            leftSection={<IconList size={16} />}
            rightSection={
              selectedBloodType ? (
                <Badge size="sm" variant="light" color="blue">
                  {selectedBloodType}
                </Badge>
              ) : null
            }
          >
            Blood Units
          </Tabs.Tab>
        </Tabs.List>

        <Tabs.Panel value="summary" pt="md">
          <Stack gap="md">
            <CustomTable data={mockInventory} columns={columns} />
          </Stack>
        </Tabs.Panel>

        <Tabs.Panel value="details" pt="md">
          <Stack gap="md">
            <Group justify="space-between">
              {selectedBloodType && (
                <Group>
                  <Text fw={500}>{getFilteredUnits()}</Text>
                  <Button
                    variant="subtle"
                    size="xs"
                    onClick={() => setSelectedBloodType(null)}
                  >
                    Clear Filter
                  </Button>
                </Group>
              )}
            </Group>

            <BloodUnitList
            // bloodTypeFilter={selectedBloodType}
            // expandedView={expandedView}
            />
          </Stack>
        </Tabs.Panel>
      </Tabs>

      {activeTab === 'summary' && (
        <Paper shadow="xs" p="md" radius="md" withBorder>
          <Group justify="space-between" mb="md">
            <Title order={4}>Recent Units</Title>
            <Button
              variant="subtle"
              rightSection={
                expandedView ? (
                  <IconChevronUp size={16} />
                ) : (
                  <IconChevronDown size={16} />
                )
              }
              onClick={() => setExpandedView(!expandedView)}
            >
              {expandedView ? 'Collapse' : 'Expand'}
            </Button>
          </Group>

          <BloodUnitList
          // limit={expandedView ? undefined : 5}
          // compact={!expandedView}
          />
        </Paper>
      )}
    </Stack>
  );
}
