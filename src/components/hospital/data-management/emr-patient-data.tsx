import { Table } from '@/components/data-tables/table';
import { FHIRPatientResource } from '@/lib/schemas/types';
import { Button } from '@mantine/core';
import { useState } from 'react';

interface PatientTableProps {
  patientData: FHIRPatientResource;
}

const PatientTable = ({ patientData }: PatientTableProps) => {
  const [filter, setFilter] = useState('');

  return (
    <div className="relative">
      <div className="absolute right-0">
        <Button>Import Patients</Button>
      </div>

      <Table
        total={patientData?.total ?? 0}
        data={
          patientData?.entry?.filter((entry) =>
            `${entry.resource.name[0].prefix?.join(
              ' '
            )} ${entry.resource.name[0].given?.join(' ')} ${
              entry.resource.name[0].family
            }`
              .toLocaleLowerCase()
              ?.includes(filter?.toLocaleLowerCase() || '')
          ) ?? []
        }
        onRequestChange={(req: any) => setFilter(req.name__like)}
        config={{
          baseUrl: `hospital/settings`,
          detailUrl: `hospital/settings`,
          primaryColumn: [{ label: 'Name', value: 'name' }],
          showActionColumn: false,
          showEdit: false,
          showDelete: false,
          showNewButton: false,
          showExport: false,
          columns: [
            {
              accessor: 'name',
              title: 'Name',
              render: (row: any) =>
                `${row.resource.name[0].prefix?.join(
                  ' '
                )} ${row.resource.name[0].given?.join(' ')} ${
                  row.resource.name[0].family
                }`,
              sortable: true,
            },
            {
              accessor: 'gender',
              title: 'Gender',
              sortable: true,
              render: (row: any) => row.resource.gender ?? 'N/A',
            },
            {
              accessor: 'birthDate',
              title: 'Birth Date',
              sortable: true,
              render: (row: any) => row.resource.birthDate ?? 'N/A',
            },
            {
              accessor: 'active',
              title: 'Active',
              sortable: true,
              render: (row: any) => (row.resource.active ? 'Yes' : 'No'),
            },
            {
              accessor: 'address',
              title: 'Address',
              render: (row: any) =>
                row.address
                  ?.map((a: any) => a.line?.join(', ') ?? 'N/A')
                  .join(', ') ?? 'N/A',
            },
            {
              accessor: 'phone_number',
              title: 'Phone Number',
              render: (row: any) =>
                row.telecom
                  ?.map((t: any) => `${t.system}: ${t.value}`)
                  .join(', ') ?? 'N/A',
              sortable: true,
            },
            {
              accessor: 'email',
              title: 'Email',
              render: (row: any) =>
                row.telecom?.find((t: any) => t.system === 'email')?.value ??
                'N/A',
              sortable: true,
            },
            {
              accessor: 'identifier',
              title: 'Identifier',
              render: (row: any) =>
                row?.resource?.identifier
                  ?.map((i: any) =>
                    i.system.includes('ssn') && i?.value?.length
                      ? `ssn: ${i.value}`
                      : undefined
                  )
                  .filter(Boolean)
                  .join(', ') ?? 'N/A',
              sortable: true,
            },
          ],
        }}
      />
    </div>
  );
};

export default PatientTable;
