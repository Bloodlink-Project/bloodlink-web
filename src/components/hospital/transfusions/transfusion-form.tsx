'use client';

import {
  Button,
  Grid,
  Flex,
  Select,
  Textarea,
  MultiSelect,
  // Text,
  // Badge,
  // Group,
  Stack,
  Card,
} from '@mantine/core';
import { DatePickerInput } from '@mantine/dates';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { notifications } from '@mantine/notifications';
import {
  transfusionSchema,
  TransfusionSchema,
} from '@/lib/schemas/transfusion/transfusion.schema';
import { usePatientListQuery } from '@/lib/api/patient/patient.api';
import { useAppSelector } from '@/lib/hooks';
import {
  useCreateTransfusionMutation,
  useTransfusionReadQuery,
  useUpdateTransfusionMutation,
} from '@/lib/api/transfusion/transfusion.api';
import { useEffect } from 'react';
import DetailHeader from '@/components/common/detail-header';
import { useRouter } from '@/i18n/navigations';
import { useGetHospitalStaffQuery } from '@/lib/api/hospital/hospital.api';
import { BloodTypes, BloodUnitStatus } from '@/lib/schemas/common/types';
import { IconCalendar } from '@tabler/icons-react';
import {
  useBloodUnitListQuery,
  useUpdateBloodUnitMutation,
} from '@/lib/api/blood-unit/blood-unit.api';
import { getFormattedDate } from '@/shared/date';

export default function TransfusionForm({ id }: { id?: string }) {
  const mode = id === '+' || !id ? 'create' : 'update';

  const config = {
    title: mode === 'create' ? 'Request Blood Supply' : 'Update Blood Request',
    subTitle:
      mode === 'create'
        ? 'Send a new blood request to blood bank'
        : 'Update an existing blood request',
    showBack: true,
    backUrl: '/hospital/requests',
  };

  const {
    reset,
    handleSubmit,
    control,
    formState,
    // watch
  } = useForm<TransfusionSchema>({
    resolver: zodResolver(transfusionSchema),
    defaultValues: {
      usage_date: new Date().toISOString(),
      notes: '',
      units: [],
    },
  });

  const user = useAppSelector((state) => state.auth.user);

  const { data: transfusion } = useTransfusionReadQuery(id ?? '', {
    skip: !user || !id,
  });

  const { data: patients } = usePatientListQuery(undefined, {
    skip: !user,
  });

  const { data: medicalStaff } = useGetHospitalStaffQuery(
    {
      hospitalId: user?.hospital?.id ?? '',
    },
    {
      skip: !user,
    }
  );

  const { data: units } = useBloodUnitListQuery(
    {
      current_hospital_id__eq: user?.hospital?.id ?? '',
      status__eq: BloodUnitStatus.AVAILABLE,
      join_by_and: true,
    },
    {
      skip: !user,
    }
  );

  const [createTransfusion, { isLoading: isCreatingTransfusion }] =
    useCreateTransfusionMutation();
  const [updateTransfusion, { isLoading: isUpdatingTransfusion }] =
    useUpdateTransfusionMutation();

  const [updateBloodUnit] = useUpdateBloodUnitMutation();

  const router = useRouter();

  useEffect(() => {
    if (transfusion) {
      reset({
        ...transfusion,
        units: transfusion.units.map((unit) => unit.id),
        usage_date: new Date(transfusion.usage_date).toISOString(),
      });
    } else {
      reset({
        usage_date: new Date().toISOString(),
        notes: '',
        units: [],
        hospital_id: user?.hospital?.id ?? '',
      });
    }
  }, [transfusion, user, reset]);

  const onSubmit = async (data: any) => {
    try {
      if (mode === 'update') {
        await updateTransfusion({
          ...data,
          hospital_id: data?.hospital_id ?? user?.hospital?.id ?? '',
          request_id: id,
        }).unwrap();

        try {
          await Promise.all(
            data?.units?.map(async (unitId: string) => {
              await updateBloodUnit({
                id: unitId,
                status: BloodUnitStatus.USED,
              }).unwrap();
            }) ?? []
          );
        } catch (error) {
          console.error('Error updating transfusion:', error);
        }

        notifications.show({
          message: 'Transfusion updated successfully',
          color: 'green',
        });
      } else {
        await createTransfusion({
          ...data,
          hospital_id: user?.hospital?.id ?? '',
        }).unwrap();

        try {
          await Promise.all(
            data?.units?.map(async (unitId: string) => {
              await updateBloodUnit({
                id: unitId,
                status: BloodUnitStatus.USED,
              }).unwrap();
            }) ?? []
          );
        } catch (error) {
          console.error('Error updating transfusion:', error);
        }

        notifications.show({
          message: 'Transfusion request sent successfully',
          color: 'green',
        });
      }

      router.push('/hospital/transfusions');
    } catch (error) {
      notifications.show({
        message: 'Failed to create or update blood request',
      });
      console.log(error);
    }
  };

  return (
    <Stack>
      <DetailHeader config={config} />

      <Card shadow="sm" radius="sm" p="lg">
        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid gutter="lg" className="w-3/4">
            {/* Patient Selection */}
            <Grid.Col
              span={{
                base: 12,
                sm: 6,
              }}
            >
              <Controller
                name="patient_id"
                control={control}
                render={({ field }) => (
                  <Select
                    label="Patient"
                    placeholder="Select patient"
                    data={
                      patients?.items?.map((patient) => ({
                        value: patient.id,
                        label: `${patient.first_name} ${patient.last_name}`,
                      })) ?? []
                    }
                    searchable
                    error={formState.errors.patient_id?.message}
                    {...field}
                    onChange={field.onChange}
                  />
                )}
              />
            </Grid.Col>

            {/* Medical Staff Selection */}
            <Grid.Col
              span={{
                base: 12,
                sm: 6,
              }}
            >
              <Controller
                name="medical_staff_id"
                control={control}
                render={({ field }) => (
                  <Select
                    label="Medical Staff"
                    placeholder="Select medical staff"
                    data={
                      medicalStaff?.items?.map((staff) => ({
                        value: staff.id,
                        label: `${staff.first_name} ${staff.last_name} - ${staff.role.name} (${staff.email})`,
                      })) ?? []
                    }
                    searchable
                    error={formState.errors.medical_staff_id?.message}
                    {...field}
                  />
                )}
              />
            </Grid.Col>

            {/* Blood Group Selection */}
            <Grid.Col
              span={{
                base: 12,
                sm: 6,
              }}
            >
              <Controller
                name="blood_group"
                control={control}
                render={({ field }) => (
                  <Select
                    label="Blood Group"
                    placeholder="Select blood group"
                    data={BloodTypes.map((group) => ({
                      value: group,
                      label: group,
                    }))}
                    error={formState.errors.blood_group?.message}
                    {...field}
                  />
                )}
              />
            </Grid.Col>

            {/* Usage Date */}
            <Grid.Col
              span={{
                base: 12,
                sm: 6,
              }}
            >
              <Controller
                name="usage_date"
                control={control}
                render={({ field: { name, value, onChange } }) => (
                  <DatePickerInput
                    name={name}
                    withAsterisk
                    rightSection={<IconCalendar />}
                    label="Usage Date"
                    minDate={new Date()}
                    placeholder="Due Date"
                    value={value ? new Date(value) : null}
                    className="w-1/2"
                    onChange={(date) => {
                      onChange(date?.toISOString());
                    }}
                    error={formState?.errors?.usage_date?.message}
                  />
                )}
              />
            </Grid.Col>

            {/* Blood Units Selection */}
            <Grid.Col span={12}>
              <Controller
                name="units"
                control={control}
                render={({ field }) => (
                  <MultiSelect
                    label="Blood Units"
                    placeholder="Select blood units"
                    data={units?.items?.map((unit) => ({
                      value: unit.id,
                      label: `${unit.component_type} - ${
                        unit?.donation?.blood_group ?? ''
                      } (${unit.quantity}ml) - Exp: ${getFormattedDate(
                        unit.expiry_date
                      )}`,
                    }))}
                    searchable
                    clearable
                    error={formState.errors.units?.message}
                    {...field}
                  />
                )}
              />
            </Grid.Col>

            {/* Selected Units Display */}
            {/* {watch('units') && watch('units')!.length > 0 && (
              <Grid.Col span={12}>
                <Text size="sm" fw={500} mb="xs">
                  Selected Units:
                </Text>
                <Group gap="xs">
                  {watch('units')!.map((unitId) => {
                    const unit = units?.items?.find((u) => u.id === unitId);
                    return unit ? (
                      <Badge key={unitId} variant="light" size="lg">
                        {unit.component_type} -{' '}
                        {unit?.donation?.blood_group ?? ''} ({unit.quantity}ml)
                        - Exp: {getFormattedDate(unit.expiry_date)}`,
                      </Badge>
                    ) : null;
                  })}
                </Group>
              </Grid.Col>
            )} */}

            {/* Notes */}
            <Grid.Col span={12}>
              <Controller
                name="notes"
                control={control}
                render={({ field }) => (
                  <Textarea
                    label="Notes"
                    placeholder="Enter any additional notes about the transfusion..."
                    rows={4}
                    error={formState.errors.notes?.message}
                    {...field}
                    value={field.value || ''}
                  />
                )}
              />
            </Grid.Col>

            {/* Submit Button */}
            <Grid.Col span={12}>
              <Flex justify="end" mt="md">
                <Button
                  type="submit"
                  loading={isCreatingTransfusion || isUpdatingTransfusion}
                  disabled={isCreatingTransfusion || isUpdatingTransfusion}
                  size="md"
                >
                  {mode === 'create' ? 'Record' : 'Update'} Transfusion
                </Button>
              </Flex>
            </Grid.Col>
          </Grid>
        </form>
      </Card>
    </Stack>
  );
}
