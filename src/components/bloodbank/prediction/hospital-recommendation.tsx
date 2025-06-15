import React, { useState } from 'react';
import { Table, Collapse, Text, Badge, ActionIcon } from '@mantine/core';
import { IconChevronDown, IconChevronRight } from '@tabler/icons-react';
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
  showHospitalName?: boolean;
}

export default function HospitalRecommendationTable({
  hospitalData,
  showHospitalName = true,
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

  return (
    <Table striped highlightOnHover>
      <Table.Thead>
        <Table.Tr>
          <Table.Th></Table.Th>
          {showHospitalName && <Table.Th>Hospital Name</Table.Th>}
          {showHospitalName && <Table.Th>Location</Table.Th>}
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

              {showHospitalName && (
                <Table.Td>
                  <Text fw={500}>{hospital.name}</Text>
                </Table.Td>
              )}
              {showHospitalName && (
                <Table.Td>
                  <Text size="sm" c="dimmed">
                    {hospital.location}
                  </Text>
                </Table.Td>
              )}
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
                    <InventoryAnalysis hospitalData={hospital} />
                  </div>
                </Collapse>
              </Table.Td>
            </Table.Tr>
          </React.Fragment>
        ))}
      </Table.Tbody>
    </Table>
  );
}
