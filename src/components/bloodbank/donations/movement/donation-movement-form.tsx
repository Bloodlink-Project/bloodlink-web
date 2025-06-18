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
import { useDonationCentersListQuery } from '@/lib/api/donation-centers/donation-centers.api';
import {
  donationMovementSchema,
  DonationMovementSchema,
} from '@/lib/schemas/donation/donation-movement.schema';
import { useRegionListQuery } from '@/lib/api/region/region.api';
import {
  useCreateDonationMovementMutation,
  useDonationMovementReadQuery,
  useListUniqueTrackingIdsQuery,
  useUpdateDonationMovementMutation,
} from '@/lib/api/donation/donation-movement.api';
import { Donation } from '@/lib/schemas/donation/donation.schema';
import {
  getDonationLocationId,
  getDonationLocationType,
  getLocationName,
} from './utils';
import { cleanData } from '@/components/common/utils';
import { donationSlice } from '@/lib/api/donation/donation.api';

export default function DonationMovementForm({
  id,
  donation,
  onSubmit,
}: {
  id: string;
  donation: Donation;
  onSubmit?: () => void;
}) {
  const mode = id === '+' ? 'create' : 'update';

  const user = useAppSelector((state) => state.auth.user);
  const dispatch = useAppDispatch();

  const form = useForm<DonationMovementSchema>({
    resolver: zodResolver(donationMovementSchema),
    defaultValues: {
      from_type: OwningEntityType.COLLECTION_CENTER,
      from_collection_center_id: '',
      from_bloodbank_id: '',

      to_type: OwningEntityType.BLOODBANK,
      to_collection_center_id: '',
      to_bloodbank_id: '',
      to_hospital_id: '',

      requested_by_id: '',
      tracking_id: '',
      donation_id: donation.id,
      notes: '',
    },
  });

  const router = useRouter();

  const { data: regions } = useRegionListQuery(undefined, {
    skip: !user,
  });
  const { data: donationCenters } = useDonationCentersListQuery(undefined, {
    skip: !user,
  });

  const [createDonationMovement, { isLoading: isCreating }] =
    useCreateDonationMovementMutation();
  const [updateDonationMovement, { isLoading: isUpdating }] =
    useUpdateDonationMovementMutation();

  const { data: donationMovement } = useDonationMovementReadQuery(id ?? '', {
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
    if (donationMovement) {
      form.reset({
        ...donationMovement,
      });
    } else if (user) {
      form.setValue('requested_by_id', (user as BloodBankStaff)?.id);

      if (
        getDonationLocationType(donation) === OwningEntityType.COLLECTION_CENTER
      ) {
        form.setValue(
          'from_collection_center_id',
          getDonationLocationId(donation)
        );
        form.setValue('from_type', OwningEntityType.COLLECTION_CENTER);
      } else {
        form.setValue('from_type', OwningEntityType.BLOODBANK);
        form.setValue('from_bloodbank_id', getDonationLocationId(donation));
      }
    }
  }, [user, form, donationMovement, donation]);

  const handleSubmit = async (data: any) => {
    const cleaned = cleanData(data);

    if (data.tracking_id) {
      cleaned.carrier_id = trackingIds?.items?.find(
        (item) => item.tracking_id === data.tracking_id
      )?.carrier_id;
    }

    try {
      if (mode === 'update') {
        await updateDonationMovement(cleaned);
        dispatch(
          donationSlice.util.invalidateTags([
            { type: 'donations', id: donation.id },
            { type: 'donations', id: 'LIST' },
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
        await createDonationMovement({ ...cleaned, requested_by_id: user?.id });
        dispatch(
          donationSlice.util.invalidateTags([
            { type: 'donations', id: donation.id },
            { type: 'donations', id: 'LIST' },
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

      router.push(`/bloodbank/donations/detail/${donation.id}`);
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
                      value: OwningEntityType.COLLECTION_CENTER,
                      label: 'Collection Center',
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
                      value: OwningEntityType.COLLECTION_CENTER,
                      label: 'Collection Center',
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
              name="from_collection_center_id"
              control={form.control}
              render={({ field: { name, value, onChange } }) => (
                <Select
                  name={name}
                  placeholder="Collection Center"
                  label={`From (Collection Center)`}
                  className={
                    form.watch('from_type') === 'collection_center'
                      ? ''
                      : 'hidden'
                  }
                  value={value}
                  onChange={onChange}
                  withAsterisk
                  error={
                    form.formState.errors?.from_collection_center_id?.message
                  }
                  data={
                    donationCenters?.items.map((donationCenter) => ({
                      value: donationCenter.id,
                      label: `${donationCenter.name}`,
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
              name="to_collection_center_id"
              control={form.control}
              render={({ field: { name, value, onChange } }) => (
                <Select
                  name={name}
                  placeholder="Collection Center"
                  label={`To (Collection Center)`}
                  className={
                    form.watch('to_type') === 'collection_center'
                      ? ''
                      : 'hidden'
                  }
                  value={value}
                  onChange={onChange}
                  withAsterisk
                  error={
                    form.formState.errors?.to_collection_center_id?.message
                  }
                  data={
                    donationCenters?.items
                      .filter(
                        (donationCenter) =>
                          donationCenter.id !==
                          form.watch('from_collection_center_id')
                      )
                      .map((donationCenter) => ({
                        value: donationCenter.id,
                        label: `${donationCenter.name}`,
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
