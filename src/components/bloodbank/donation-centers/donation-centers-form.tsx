'use client';

import {
  TextInput,
  Textarea,
  Button,
  Grid,
  Title,
  Flex,
  NumberInput,
} from '@mantine/core';
import { TimeInput } from '@mantine/dates';
import LocationPicker from './location-picker';
import PhoneNumber from '@/components/common/phone-input/phone-input';
import { Controller, useForm } from 'react-hook-form';
import {
  donationCenterSchema,
  DonationCenterSchema,
} from '@/lib/schemas/donation-center/donation-center.schema';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  useCreateDonationCentersMutation,
  useDonationCentersReadQuery,
  useUpdateDonationCentersMutation,
} from '@/lib/api/donation-centers/donation-centers.api';
import { notifications } from '@mantine/notifications';
import { useRouter } from '@/i18n/navigations';
import { useAppSelector } from '@/lib/hooks';
import { useEffect } from 'react';

export default function DonationCentersForm({ id }: { id: string }) {
  const mode = id === '+' ? 'create' : 'update';

  const user = useAppSelector((state) => state.auth.user);

  const form = useForm<DonationCenterSchema>({
    resolver: zodResolver(donationCenterSchema),
    defaultValues: {
      name: '',
      location: '',
      latitude: 9.04,
      longitude: 38.74,
      contact: '+251',
      is_active: true,
    },
  });

  const router = useRouter();

  const [createDonationCenter, { isLoading: isCreating }] =
    useCreateDonationCentersMutation();
  const [updateDonationCenter, { isLoading: isUpdating }] =
    useUpdateDonationCentersMutation();

  const { data: donationCenter } = useDonationCentersReadQuery(id ?? '', {
    skip: id === '+' || !id || !user,
  });

  useEffect(() => {
    if (donationCenter) {
      form.reset(donationCenter);
    } else if (user) {
      form.setValue('manager_id', user.id);
    }
  }, [user, form, donationCenter]);

  const handleLocationSelect = (lat: number, lng: number) => {
    form.setValue('latitude', lat);
    form.setValue('longitude', lng);
  };

  const handleSubmit = async (data: any) => {
    try {
      if (mode === 'update') {
        await updateDonationCenter(data);
        notifications.show({
          message: 'Donation center updated successfully',
          color: 'green',
        });
      } else {
        await createDonationCenter(data);
        notifications.show({
          message: 'Donation center created successfully',
          color: 'green',
        });
      }

      router.push('/bloodbank/donation-centers');
    } catch (error) {
      notifications.show({
        message: 'Failed to create or update donation center',
      });
      console.log(error);
    }
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <Title order={3}>
        {mode === 'create' ? 'Create' : 'Update'} Donation Center
      </Title>

      <form onSubmit={form.handleSubmit(handleSubmit)}>
        <Grid gutter="lg">
          <Grid.Col span={12}>
            <Controller
              name="name"
              control={form.control}
              render={({ field }) => (
                <TextInput
                  label="Name"
                  placeholder="Enter the name of the donation center"
                  error={form.formState.errors.name?.message}
                  {...field}
                />
              )}
            />
          </Grid.Col>
          <Grid.Col>
            <Controller
              name="location"
              control={form.control}
              render={({ field }) => (
                <Textarea
                  label="Location"
                  placeholder="Enter the full address"
                  error={form.formState.errors.location?.message}
                  {...field}
                />
              )}
            />
          </Grid.Col>

          <p className="ml-2.5 font-medium text-sm">Pick the location</p>
          <LocationPicker
            latitude={form.watch('latitude')}
            longitude={form.watch('longitude')}
            onLocationSelect={handleLocationSelect}
          />

          <Grid.Col span={6}>
            <Controller
              name="latitude"
              control={form.control}
              render={({ field }) => (
                <NumberInput
                  label="Latitude"
                  placeholder="Enter latitude"
                  error={form.formState.errors.latitude?.message}
                  {...field}
                />
              )}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <Controller
              name="longitude"
              control={form.control}
              render={({ field }) => (
                <NumberInput
                  label="Longitude"
                  placeholder="Enter longitude"
                  error={form.formState.errors.longitude?.message}
                  {...field}
                />
              )}
            />
          </Grid.Col>

          <Grid.Col span={6}>
            <Controller
              name="contact"
              control={form.control}
              render={({ field }) => (
                <PhoneNumber
                  label="Contact Number"
                  placeholder="Enter phone number"
                  error={form.formState.errors.contact?.message}
                  {...field}
                />
              )}
            />
          </Grid.Col>

          <Grid.Col span={6}></Grid.Col>

          <Grid.Col span={6}>
            <Controller
              name="opens_at"
              control={form.control}
              render={({ field }) => (
                <TimeInput
                  label="Opening Time"
                  placeholder="Select the opening time for the center"
                  error={form.formState.errors.opens_at?.message}
                  {...field}
                />
              )}
            />
          </Grid.Col>

          <Grid.Col span={6}>
            <Controller
              name="closes_at"
              control={form.control}
              render={({ field }) => (
                <TimeInput
                  label="Closing Time"
                  placeholder="Select the closing time for the center"
                  error={form.formState.errors.closes_at?.message}
                  {...field}
                />
              )}
            />
          </Grid.Col>
          <Grid.Col span={12}>
            <Flex justify="end" mt="md">
              <Button
                loading={isCreating || isUpdating}
                disabled={isCreating || isUpdating}
                type="submit"
              >
                {mode === 'create' ? 'Create' : 'Update'} Donation Center
              </Button>
            </Flex>
          </Grid.Col>
        </Grid>
      </form>
    </div>
  );
}
