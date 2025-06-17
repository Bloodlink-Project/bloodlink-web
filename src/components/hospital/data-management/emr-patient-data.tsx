'use client';

import { Table } from '@/components/data-tables/table';
import {
  useBulkCreatePatientMutation,
  useCreatePatientMutation,
  usePatientListQuery,
} from '@/lib/api/patient/patient.api';
import { useAppSelector } from '@/lib/hooks';
import { Gender } from '@/lib/schemas/common/types';
import { FHIRPatientResource } from '@/lib/schemas/types';
import { Patient } from '@/lib/schemas/user/user.schema';
import { Button, Flex, Loader, Tooltip } from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { IconCheck, IconDownload } from '@tabler/icons-react';
import { useState } from 'react';

interface PatientTableProps {
  patientData: FHIRPatientResource;
}

const PatientTable = ({ patientData }: PatientTableProps) => {
  const [filter, setFilter] = useState('');
  const user = useAppSelector((state) => state.auth.user);
  const { data: existingPatients, isLoading: isExistingPatientsLoading } =
    usePatientListQuery(undefined, {
      skip: !user,
    });

  const [singleLoadId, setSingleLoadId] = useState<string | null>(null);

  const [bulkCreate, { isLoading: isBulkCreating }] =
    useBulkCreatePatientMutation();
  const [create, { isLoading: isCreating }] = useCreatePatientMutation();

  const patientsInBlo = existingPatients?.items
    ?.filter((patient) => patient.emr_id && patient.emr_id.length > 0)
    .map((patient) => patient.emr_id);

  const handleImport = async () => {
    const existingEmrIds = existingPatients?.items?.reduce(
      (acc: Record<string, Patient>, patient) => {
        if (patient.emr_id) {
          acc[patient.emr_id] = patient;
        }
        return acc;
      },
      {}
    );

    await bulkCreate({
      patients: patientData?.entry
        ?.map((entry) => {
          const emrPatient = entry.resource;
          const existingPatient = existingEmrIds?.[emrPatient.id];

          if (existingPatient) return;

          return {
            hospital_id: user?.hospital?.id,
            emr_id: emrPatient.id,
            first_name: emrPatient.name[0].given?.join(' '),
            last_name: emrPatient.name[0].family,
            date_of_birth: emrPatient.birthDate,
            gender: emrPatient.gender === 'male' ? Gender.MALE : Gender.FEMALE,
            phone_number: emrPatient.telecom?.find((t) => t.system === 'phone')
              ?.value,
          };
        })
        .filter(Boolean) as Patient[],
    }).unwrap();

    notifications.show({
      title: 'Success',
      message: 'Patients imported successfully',
      color: 'green',
    });
  };

  const handleSingleImport = async (patient: any) => {
    try {
      const emrPatient = patient.resource;
      const existingPatient = existingPatients?.items?.find(
        (p) => p.emr_id === emrPatient.id
      );

      if (existingPatient) {
        notifications.show({
          title: 'Error',
          message: 'Patient already exists',
          color: 'red',
        });
        return;
      }

      await create({
        hospital_id: user?.hospital?.id,
        emr_id: emrPatient.id,
        first_name: emrPatient.name[0].given?.join(' '),
        last_name: emrPatient.name[0].family,
        date_of_birth: emrPatient.birthDate,
        gender: emrPatient.gender === 'male' ? Gender.MALE : Gender.FEMALE,
      }).unwrap();

      notifications.show({
        title: 'Success',
        message: 'Patient imported successfully',
        color: 'green',
      });
    } catch (error) {
      console.error('Error importing patient:', error);
      notifications.show({
        title: 'Error',
        message: 'Failed to import patient',
      });
    } finally {
      setSingleLoadId(null);
    }
  };

  const isButtonDisabled =
    isExistingPatientsLoading || isBulkCreating || isCreating;

  return (
    <div className="relative">
      <div className="absolute right-0">
        <Button
          disabled={isButtonDisabled}
          onClick={handleImport}
          loading={isBulkCreating || isCreating}
        >
          Import Patients
        </Button>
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
              render: (row: any) => (
                <Flex gap="xs">
                  <span className={'text-sm text-primary'}>
                    {patientsInBlo?.includes(row.resource.id) ? (
                      <Tooltip label="Already imported">
                        <IconCheck color="green" />
                      </Tooltip>
                    ) : (
                      <Tooltip label="Will be imported">
                        {singleLoadId === row.resource.id ? (
                          <Loader />
                        ) : (
                          <IconDownload
                            onClick={() => {
                              if (isButtonDisabled) return;
                              setSingleLoadId(row.resource.id);
                              handleSingleImport(row);
                            }}
                          />
                        )}
                      </Tooltip>
                    )}
                  </span>
                  <span>
                    {row.resource.name[0].prefix?.join(' ')}{' '}
                    {row.resource.name[0].given?.join(' ')}{' '}
                    {row.resource.name[0].family}
                  </span>
                </Flex>
              ),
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
