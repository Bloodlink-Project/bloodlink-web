'use client';

import { Button, Grid, Flex, Select } from '@mantine/core';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { notifications } from '@mantine/notifications';
import { useRouter } from '@/i18n/navigations';
import { useAppDispatch, useAppSelector } from '@/lib/hooks';
import { useEffect } from 'react';

import { MovementStatus, OwningEntityType } from '@/lib/schemas/common/types';
import { BloodBankStaff } from '@/lib/schemas/user/user.schema';
import {
  bloodUnitMovementSchema,
  BloodUnitMovementSchema,
} from '@/lib/schemas/blood-units/blood-unit-movement.schema';
import { useRegionListQuery } from '@/lib/api/region/region.api';
import {
  useCreateBloodUnitMovementMutation,
  useBloodUnitMovementReadQuery,
  useListUniqueTrackingIdsQuery,
  useUpdateBloodUnitMovementMutation,
} from '@/lib/api/blood-unit/blood-unit-movement.api';
import { BloodUnit } from '@/lib/schemas/blood-units/blood-units.schema';
import {
  getBloodUnitLocationId,
  getBloodUnitLocationType,
  getLocationName,
} from './utils';
import { cleanData } from '@/components/common/utils';
import { bloodUnitSlice } from '@/lib/api/blood-unit/blood-unit.api';
import { useGetHospitalsQuery } from '@/lib/api/hospital/hospital.api';

export default function BloodUnitMovementForm({
  id,
  bloodUnit,
  onSubmit,
}: {
  id: string;
  bloodUnit: BloodUnit;
  onSubmit?: () => void;
}) {
  const mode = id === '+' ? 'create' : 'update';

  const user = useAppSelector((state) => state.auth.user);
  const dispatch = useAppDispatch();

  const form = useForm<BloodUnitMovementSchema>({
    resolver: zodResolver(bloodUnitMovementSchema),
    defaultValues: {
      from_type: OwningEntityType.BLOODBANK,
      from_hospital_id: '',
      from_bloodbank_id: '',

      to_type: OwningEntityType.HOSPITAL,
      to_bloodbank_id: '',
      to_hospital_id: '',

      requested_by_id: '',
      tracking_id: '',
      blood_unit_id: bloodUnit.id,
      notes: '',
    },
  });

  const router = useRouter();

  const { data: regions } = useRegionListQuery(undefined, {
    skip: !user,
  });
  const { data: bloodUnitCenters } = useGetHospitalsQuery(undefined, {
    skip: !user,
  });

  const [createBloodUnitMovement, { isLoading: isCreating }] =
    useCreateBloodUnitMovementMutation();
  const [updateBloodUnitMovement, { isLoading: isUpdating }] =
    useUpdateBloodUnitMovementMutation();

  const { data: bloodUnitMovement } = useBloodUnitMovementReadQuery(id ?? '', {
    skip: id === '+' || !id || !user,
  });

  const { data: trackingIds } = useListUniqueTrackingIdsQuery(
    {
      status__in:
        [MovementStatus.INITIATED, MovementStatus.SENDER_PENDING].join(',') ??
        '',
    },
    {
      skip: !user,
    }
  );

  useEffect(() => {
    if (bloodUnitMovement) {
      form.reset({
        ...bloodUnitMovement,
      });
    } else if (user) {
      form.setValue('requested_by_id', (user as BloodBankStaff)?.id);

      if (getBloodUnitLocationType(bloodUnit) === OwningEntityType.HOSPITAL) {
        form.setValue('from_hospital_id', getBloodUnitLocationId(bloodUnit));
      } else {
        form.setValue('from_bloodbank_id', getBloodUnitLocationId(bloodUnit));
      }
    }
  }, [user, form, bloodUnitMovement, bloodUnit]);

  const handleSubmit = async (data: any) => {
    const cleaned = cleanData(data);

    if (data.tracking_id) {
      cleaned.carrier_id = trackingIds?.items?.find(
        (item) => item.tracking_id === data.tracking_id
      )?.carrier_id;
    }

    try {
      if (mode === 'update') {
        await updateBloodUnitMovement(cleaned);
        dispatch(
          bloodUnitSlice.util.invalidateTags([
            { type: 'bloodUnits', id: bloodUnit.id },
            { type: 'bloodUnits', id: 'LIST' },
          ])
        );
        notifications.show({
          message: 'Tracking log updated successfully',
          color: 'green',
        });
        if (onSubmit) {
          onSubmit();
        }
      } else {
        await createBloodUnitMovement({
          ...cleaned,
          requested_by_id: user?.id,
        });
        dispatch(
          bloodUnitSlice.util.invalidateTags([
            { type: 'blood-units', id: bloodUnit.id },
            { type: 'blood-units', id: 'LIST' },
          ])
        );
        notifications.show({
          message: 'Tracking log created successfully',
          color: 'green',
        });
        if (onSubmit) {
          onSubmit();
        }
      }

      router.push(`/bloodbank/inventory/detail/${bloodUnit.id}`);
    } catch (error) {
      notifications.show({
        message: 'Failed to create or update log',
      });
      console.log(error);
    }
  };

  return (
    <div className=" bg-white rounded-lg">
      <form onSubmit={form.handleSubmit(handleSubmit)}>
        <Grid gutter="lg">
          {/* From - To Selector */}
          <Grid.Col
            span={{
              base: 12,
              sm: 6,
            }}
          >
            <Controller
              name="from_type"
              control={form.control}
              render={({ field: { name, value, onChange } }) => (
                <Select
                  name={name}
                  placeholder="Source (current location)"
                  label={`Current Location`}
                  value={value}
                  onChange={onChange}
                  withAsterisk
                  error={form.formState.errors?.from_type?.message}
                  data={[
                    {
                      value: OwningEntityType.BLOODBANK,
                      label: 'Blood Bank',
                    },
                    {
                      value: OwningEntityType.HOSPITAL,
                      label: 'Hospital',
                    },
                  ]}
                />
              )}
            />
          </Grid.Col>
          <Grid.Col
            span={{
              base: 12,
              sm: 6,
            }}
          >
            <Controller
              name="to_type"
              control={form.control}
              render={({ field: { name, value, onChange } }) => (
                <Select
                  name={name}
                  placeholder="Destination (where to send)"
                  label={`Destination`}
                  value={value}
                  onChange={onChange}
                  withAsterisk
                  error={form.formState.errors?.to_type?.message}
                  data={[
                    {
                      value: OwningEntityType.HOSPITAL,
                      label: 'Hospital',
                    },
                    {
                      value: OwningEntityType.BLOODBANK,
                      label: 'Blood Bank',
                    },
                  ]}
                />
              )}
            />
          </Grid.Col>

          {/* From selectors */}
          <Grid.Col
            span={{
              base: 12,
              sm: 6,
            }}
          >
            <Controller
              name="from_hospital_id"
              control={form.control}
              render={({ field: { name, value, onChange } }) => (
                <Select
                  name={name}
                  placeholder="Hospital"
                  label={`From (Hospital)`}
                  className={
                    form.watch('from_type') === 'hospital' ? '' : 'hidden'
                  }
                  value={value}
                  onChange={onChange}
                  withAsterisk
                  error={form.formState.errors?.from_hospital_id?.message}
                  data={
                    bloodUnitCenters?.items.map((bloodUnitCenter) => ({
                      value: bloodUnitCenter.id,
                      label: `${bloodUnitCenter.name}`,
                    })) ?? []
                  }
                />
              )}
            />

            <Controller
              name="from_bloodbank_id"
              control={form.control}
              render={({ field: { name, value, onChange } }) => (
                <Select
                  name={name}
                  placeholder="Blood Bank"
                  label={`From (Blood Bank)`}
                  className={
                    form.watch('from_type') === 'bloodbank' ? '' : 'hidden'
                  }
                  value={value}
                  onChange={onChange}
                  withAsterisk
                  error={form.formState.errors?.from_bloodbank_id?.message}
                  data={
                    regions?.items.map((region) => ({
                      value: region.id,
                      label: `${region.name}`,
                    })) ?? []
                  }
                />
              )}
            />
          </Grid.Col>

          {/* To selectors */}
          <Grid.Col
            span={{
              base: 12,
              sm: 6,
            }}
          >
            <Controller
              name="to_hospital_id"
              control={form.control}
              render={({ field: { name, value, onChange } }) => (
                <Select
                  name={name}
                  placeholder="Hospital"
                  label={`To (Hospital)`}
                  className={
                    form.watch('to_type') === 'hospital' ? '' : 'hidden'
                  }
                  value={value}
                  onChange={onChange}
                  withAsterisk
                  error={form.formState.errors?.to_hospital_id?.message}
                  data={
                    bloodUnitCenters?.items
                      .filter(
                        (bloodUnitCenter) =>
                          bloodUnitCenter.id !== form.watch('from_hospital_id')
                      )
                      .map((bloodUnitCenter) => ({
                        value: bloodUnitCenter.id,
                        label: `${bloodUnitCenter.name}`,
                      })) ?? []
                  }
                />
              )}
            />

            <Controller
              name="to_bloodbank_id"
              control={form.control}
              render={({ field: { name, value, onChange } }) => (
                <Select
                  name={name}
                  placeholder="Blood Bank"
                  label={`To (Blood Bank)`}
                  className={
                    form.watch('to_type') === 'bloodbank' ? '' : 'hidden'
                  }
                  value={value}
                  onChange={onChange}
                  withAsterisk
                  error={form.formState.errors?.to_bloodbank_id?.message}
                  data={
                    regions?.items.map((region) => ({
                      value: region.id,
                      label: `${region.name}`,
                    })) ?? []
                  }
                />
              )}
            />
          </Grid.Col>

          {trackingIds &&
            trackingIds?.items &&
            trackingIds?.items?.length > 0 && (
              <Grid.Col
                span={{
                  base: 12,
                }}
              >
                <Controller
                  name="tracking_id"
                  control={form.control}
                  render={({ field: { name, value, onChange } }) => (
                    <Select
                      name={name}
                      placeholder="Select existing batch"
                      label={`Tracking ID (Optional)`}
                      value={value}
                      onChange={onChange}
                      withAsterisk
                      error={form.formState.errors?.tracking_id?.message}
                      data={
                        trackingIds?.items?.map((item) => {
                          return {
                            value: item.tracking_id,
                            label: `${getLocationName(
                              item,
                              true
                            )} to ${getLocationName(item, false)} (${
                              item.tracking_id
                            })`,
                          };
                        }) ?? []
                      }
                    />
                  )}
                />
              </Grid.Col>
            )}

          <Grid.Col
            span={{
              base: 12,
            }}
          >
            <Flex justify="end" mt="md">
              <Button
                loading={isCreating || isUpdating}
                disabled={isCreating || isUpdating}
                type="submit"
              >
                {mode === 'create' ? 'Initiate' : 'Update'} Transfer
              </Button>
            </Flex>
          </Grid.Col>
        </Grid>
      </form>
    </div>
  );
}
