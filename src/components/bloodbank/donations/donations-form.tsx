'use client';

import { Button, Grid, Title, Flex, Select, NumberInput } from '@mantine/core';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { notifications } from '@mantine/notifications';
import { useRouter } from '@/i18n/navigations';
import { useAppSelector } from '@/lib/hooks';
import { useEffect } from 'react';
import {
  useUpdateDonationMutation,
  useCreateDonationMutation,
  useDonationReadQuery,
} from '@/lib/api/donation/donation.api';
import {
  donationSchema,
  DonationSchema,
} from '@/lib/schemas/donation/donation.schema';
import { BloodGroup, OwningEntityType } from '@/lib/schemas/common/types';
import { BloodBankStaff } from '@/lib/schemas/user/user.schema';
import { DatePickerInput } from '@mantine/dates';
import {
  useDonorListQuery,
  useUpdateDonorMutation,
} from '@/lib/api/donor/donor.api';
import { useDonationCentersListQuery } from '@/lib/api/donation-centers/donation-centers.api';

export default function BloodDonationForm({ id }: { id: string }) {
  const mode = id === '+' ? 'create' : 'update';

  const user = useAppSelector((state) => state.auth.user);

  const form = useForm<DonationSchema>({
    resolver: zodResolver(donationSchema),
    defaultValues: {
      blood_group: '',
      quantity: 0,
      collection_date: new Date().toISOString(),
      donor_id: '',
      collection_center_id: '',
      current_location_type: OwningEntityType.COLLECTION_CENTER,
    },
  });

  const router = useRouter();

  const { data: donors, isLoading: isDonorLoading } = useDonorListQuery(
    undefined,
    {
      skip: !user,
    }
  );
  const { data: donationCenters, isLoading: isDonationCenterLoading } =
    useDonationCentersListQuery(undefined, {
      skip: !user,
    });

  const [createDonation, { isLoading: isCreating }] =
    useCreateDonationMutation();
  const [updateDonation, { isLoading: isUpdating }] =
    useUpdateDonationMutation();

  const { data: donation } = useDonationReadQuery(id ?? '', {
    skip: id === '+' || !id || !user,
  });

  const [updateDonor] = useUpdateDonorMutation();

  useEffect(() => {
    if (donation) {
      form.reset({
        ...donation,
        collection_date: new Date(donation.collection_date).toISOString(),
      });
    } else if (user) {
      form.setValue(
        'collection_center_id',
        (user as BloodBankStaff)?.collection_center?.id
      );
    }
  }, [user, form, donation]);

  const handleSubmit = async (data: any) => {
    try {
      if (mode === 'update') {
        await updateDonation(data);
        notifications.show({
          message: 'Donation updated successfully',
          color: 'green',
        });
      } else {
        await createDonation(data);
        notifications.show({
          message: 'Donation created successfully',
          color: 'green',
        });
      }

      try {
        await updateDonor({
          id: data.donor_id,
          last_donation_date: new Date(data.collection_date).toISOString(),
          blood_group: data.blood_group,
        });
      } catch (error) {
        console.error('Failed to update donor:', error);
      }

      router.push('/bloodbank/donations');
    } catch (error) {
      notifications.show({
        message: 'Failed to create or update donation',
      });
      console.log(error);
    }
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <Title order={3} mb={8}>
        {mode === 'create' ? 'Create' : 'Update'} Donation
      </Title>

      <form onSubmit={form.handleSubmit(handleSubmit)}>
        <Grid gutter="lg">
          <Grid.Col
            span={{
              base: 12,
              sm: 6,
            }}
          >
            <Controller
              name="blood_group"
              control={form.control}
              render={({ field: { name, value, onChange } }) => (
                <Select
                  name={name}
                  placeholder="Blood Group"
                  label="Blood Group"
                  value={value}
                  onChange={onChange}
                  withAsterisk
                  error={form.formState.errors?.blood_group?.message}
                  data={Object.values(BloodGroup)}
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
              name="quantity"
              control={form.control}
              render={({ field }) => (
                <NumberInput
                  label="Quantity"
                  placeholder="Enter the quantity"
                  min={0}
                  suffix=" ml"
                  error={form.formState.errors.quantity?.message}
                  {...field}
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
              name="collection_date"
              control={form.control}
              render={({ field }) => (
                <DatePickerInput
                  label="Collection Date"
                  placeholder="Select collection date"
                  value={field.value ? new Date(field.value) : null}
                  onChange={(date) => {
                    field.onChange(date?.toISOString());
                  }}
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
              name="donor_id"
              control={form.control}
              render={({ field }) => (
                <Select
                  label="Donor"
                  disabled={isDonorLoading}
                  data={
                    donors?.items.map((staff) => ({
                      value: staff.id,
                      label: `${staff.first_name} ${staff.last_name} (${staff.email})`,
                    })) ?? []
                  }
                  searchable
                  placeholder="Select donor"
                  withAsterisk
                  error={form.formState.errors.donor_id?.message}
                  {...field}
                />
              )}
            />
          </Grid.Col>

          <Grid.Col span={6}>
            <Controller
              name="collection_center_id"
              control={form.control}
              render={({ field }) => (
                <Select
                  label="Collection Center"
                  disabled={isDonationCenterLoading}
                  data={
                    donationCenters?.items.map((center) => ({
                      value: center.id,
                      label: `${center.name}`,
                    })) ?? []
                  }
                  searchable
                  placeholder="Select collection center"
                  withAsterisk
                  error={form.formState.errors.donor_id?.message}
                  {...field}
                />
              )}
            />
          </Grid.Col>

          <Grid.Col
            span={{
              base: 12,
              sm: 6,
            }}
          ></Grid.Col>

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
                {mode === 'create' ? 'Create' : 'Update'} Donation
              </Button>
            </Flex>
          </Grid.Col>
        </Grid>
      </form>
    </div>
  );
}
