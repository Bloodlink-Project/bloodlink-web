import React, { useState } from 'react';
import {
  Table,
  Collapse,
  Text,
  Badge,
  ActionIcon,
  Paper,
  Button,
  Modal,
} from '@mantine/core';
import { IconChevronDown, IconChevronRight } from '@tabler/icons-react';
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { formatDate } from '@/shared/date';
import { useDisclosure } from '@mantine/hooks';
import InventoryAnalysis from './inventory-analysis';

interface HospitalBloodDemandTableProps {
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
  }[];
}

const bloodGroupColors = {
  'A+': '#e74c3c',
  'A-': '#c0392b',
  'B+': '#3498db',
  'B-': '#2980b9',
  'AB+': '#9b59b6',
  'AB-': '#8e44ad',
  'O+': '#e67e22',
  'O-': '#d35400',
};

export default function HospitalBloodDemandTable({
  hospitalData,
}: HospitalBloodDemandTableProps) {
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());
  const toggleRow = (hospitalId: string) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded.has(hospitalId)) {
      newExpanded.delete(hospitalId);
    } else {
      newExpanded.add(hospitalId);
    }
    setExpandedRows(newExpanded);
  };

  const [selectedHospital, setSelectedHospital] = useState<
    (typeof hospitalData)[0] | null
  >(null);
  const [inventoryModalOpen, { open, close }] = useDisclosure();

  const handleViewInventory = (hospital: (typeof hospitalData)[0]) => {
    setSelectedHospital(hospital);
    open();
  };

  const renderHospitalChart = (hospital: (typeof hospitalData)[0]) => {
    const chartData = hospital.dailyDemand.map((day) => ({
      ...day,
      day: day.day,
    }));

    return (
      <Paper p="md" withBorder>
        <Text size="sm" fw={500} mb="md">
          Daily Blood Group Demand - {hospital.name}
        </Text>

        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="date"
              tickFormatter={(value: string) => formatDate(value)}
            />
            <YAxis />
            <Tooltip labelFormatter={(value) => formatDate(new Date(value))} />
            <Legend />
            {Object.keys(bloodGroupColors).map((bloodGroup) => (
              <Line
                key={bloodGroup}
                type="monotone"
                dataKey={bloodGroup}
                stroke={
                  bloodGroupColors[bloodGroup as keyof typeof bloodGroupColors]
                }
                strokeWidth={2}
                dot={{ r: 4 }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </Paper>
    );
  };

  return (
    <>
      <Table striped highlightOnHover>
        <Table.Thead>
          <Table.Tr>
            <Table.Th></Table.Th>
            <Table.Th>Hospital Name</Table.Th>
            <Table.Th>Location</Table.Th>
            <Table.Th style={{ textAlign: 'center' }}>A+</Table.Th>
            <Table.Th style={{ textAlign: 'center' }}>A-</Table.Th>
            <Table.Th style={{ textAlign: 'center' }}>B+</Table.Th>
            <Table.Th style={{ textAlign: 'center' }}>B-</Table.Th>
            <Table.Th style={{ textAlign: 'center' }}>AB+</Table.Th>
            <Table.Th style={{ textAlign: 'center' }}>AB-</Table.Th>
            <Table.Th style={{ textAlign: 'center' }}>O+</Table.Th>
            <Table.Th style={{ textAlign: 'center' }}>O-</Table.Th>
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>
          {hospitalData.map((hospital) => (
            <React.Fragment key={hospital.id}>
              <Table.Tr>
                <Table.Td>
                  <ActionIcon
                    variant="subtle"
                    onClick={() => toggleRow(hospital.id)}
                    size="sm"
                  >
                    {expandedRows.has(hospital.id) ? (
                      <IconChevronDown size={16} />
                    ) : (
                      <IconChevronRight size={16} />
                    )}
                  </ActionIcon>
                </Table.Td>
                <Table.Td>
                  <Text fw={500}>{hospital.name}</Text>
                </Table.Td>
                <Table.Td>
                  <Text size="sm" c="dimmed">
                    {hospital.location}
                  </Text>
                </Table.Td>
                {Object.entries(hospital.bloodGroups).map(([group, count]) => {
                  return (
                    <Table.Td key={group} style={{ textAlign: 'center' }}>
                      <Badge
                        variant="light"
                        color={group.includes('+') ? 'red' : 'blue'}
                        size="sm"
                      >
                        {count}
                      </Badge>
                    </Table.Td>
                  );
                })}
              </Table.Tr>
              <Table.Tr>
                <Table.Td colSpan={11} p={0}>
                  <Collapse in={expandedRows.has(hospital.id)}>
                    <div style={{ padding: '1rem' }}>
                      {renderHospitalChart(hospital)}
                    </div>
                    <div className="px-4 pb-4">
                      <Button
                        variant="light"
                        onClick={() => handleViewInventory(hospital)}
                      >
                        {hospital?.name} Inventory
                      </Button>
                    </div>
                  </Collapse>
                </Table.Td>
              </Table.Tr>
            </React.Fragment>
          ))}
        </Table.Tbody>
      </Table>
      <Modal
        opened={inventoryModalOpen && !!selectedHospital}
        onClose={close}
        size={1000}
        // key={selectedHospital?.id}
      >
        {selectedHospital && (
          <InventoryAnalysis hospitalData={selectedHospital} />
        )}
      </Modal>
    </>
  );
}
