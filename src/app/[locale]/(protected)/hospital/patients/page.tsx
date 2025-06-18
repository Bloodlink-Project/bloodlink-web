'use client';

import DetailHeader from '@/components/common/detail-header';
import { Table } from '@/components/data-tables/table';
import {
  useDeletePatientMutation,
  useLazyPatientListQuery,
} from '@/lib/api/patient/patient.api';

import { CollectionQuery } from '@/lib/entity/query';
import { useAppSelector } from '@/lib/hooks';
import { getFormattedDate } from '@/shared/date';
import { Stack } from '@mantine/core';
import { notifications } from '@mantine/notifications';
import React, { useCallback } from 'react';

export default function PatientsManagement() {
  const user = useAppSelector((state) => state.auth.user);
  const [trigger, { data, isLoading, isFetching }] = useLazyPatientListQuery();
  const [deletePatient] = useDeletePatientMutation();

  const onRequestChange = useCallback(
    async (collectionQuery: CollectionQuery) => {
      if (user) {
        await trigger(collectionQuery);
      }
    },
    [user, trigger]
  );

  const onDelete = async (id: string) => {
    try {
      await deletePatient(id).unwrap();
      notifications.show({
        message: 'Patient deleted successfully',
        color: 'green',
      });
    } catch (error) {
      console.log(error);
      notifications.show({
        message: 'Failed to delete patient',
        color: 'red',
      });
    }
  };

  return (
    <Stack gap="xl">
      <DetailHeader
        config={{
          title: 'Patients',
          subTitle: 'Manage the patients in your hospital',
        }}
      />

      <Table
        total={data?.search_options?.total_count ?? data?.items?.length ?? 0}
        data={data?.items ?? []}
        onDelete={onDelete}
        onRequestChange={onRequestChange}
        config={{
          isFetching: isFetching || isLoading,
          baseUrl: `hospital/patients`,
          detailUrl: `hospital/patients/detail`,
          showNewButton: false,
          showEdit: false,
          primaryColumn: [
            { label: 'Name', value: 'first_name' },
            { label: 'Last Name', value: 'last_name' },
            { label: 'Gender', value: 'gender' },
            { label: 'Phone Number', value: 'phone_number' },
          ],
          showActionColumn: true,
          columns: [
            {
              accessor: 'first_name',
              title: 'First Name',
              sortable: true,
            },

            {
              accessor: 'last_name',
              title: 'Last Name',
              sortable: true,
            },

            {
              accessor: 'gender',
              title: 'Gender',
              sortable: true,
            },

            {
              accessor: 'date_of_birth',
              title: 'Date of Birth',
              sortable: true,
              render: (value) => {
                return getFormattedDate(value.date_of_birth);
              },
            },

            {
              accessor: 'phone_number',
              title: 'Phone Number',
              sortable: true,
            },
          ],
        }}
      />
    </Stack>
  );
}
