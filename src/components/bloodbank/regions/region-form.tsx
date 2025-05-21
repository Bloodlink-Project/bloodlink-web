'use client';

import { TextInput, Button, Grid, Title, Flex, Select } from '@mantine/core';
import PhoneNumber from '@/components/common/phone-input/phone-input';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { notifications } from '@mantine/notifications';
import { useRouter } from '@/i18n/navigations';
import { useAppSelector } from '@/lib/hooks';
import { useEffect } from 'react';
import {
  useUpdateRegionMutation,
  useCreateRegionMutation,
  useRegionReadQuery,
} from '@/lib/api/region/region.api';
import { useBloodBankStaffListQuery } from '@/lib/api/bloodbank-staff/bloodbank-staff.api';
import { regionSchema, RegionSchema } from '@/lib/schemas/region/region.schema';

export default function BloodBankRegionForm({ id }: { id: string }) {
  const mode = id === '+' ? 'create' : 'update';

  const user = useAppSelector((state) => state.auth.user);

  const form = useForm<RegionSchema>({
    resolver: zodResolver(regionSchema),
    defaultValues: {
      name: '',
      address: '',
      code: '',
      phone_number: '+251',
      director_id: '',
    },
  });

  const router = useRouter();

  const { data: staff, isLoading: isBloodBankStaffLoading } =
    useBloodBankStaffListQuery(undefined, {
      skip: !user,
    });

  const [createRegion, { isLoading: isCreating }] = useCreateRegionMutation();
  const [updateRegion, { isLoading: isUpdating }] = useUpdateRegionMutation();

  const { data: region } = useRegionReadQuery(id ?? '', {
    skip: id === '+' || !id || !user,
  });

  useEffect(() => {
    if (region) {
      form.reset(region);
    } else if (user) {
      form.setValue('director_id', user.id);
    }
  }, [user, form, region]);

  const handleSubmit = async (data: any) => {
    try {
      if (mode === 'update') {
        await updateRegion(data);
        notifications.show({
          message: 'Region updated successfully',
          color: 'green',
        });
      } else {
        await createRegion(data);
        notifications.show({
          message: 'Region created successfully',
          color: 'green',
        });
      }

      router.push('/bloodbank/settings?tab=regions');
    } catch (error) {
      notifications.show({
        message: 'Failed to create or update region',
      });
      console.log(error);
    }
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <Title order={3} mb={8}>
        {mode === 'create' ? 'Create' : 'Update'} Region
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
              name="name"
              control={form.control}
              render={({ field }) => (
                <TextInput
                  label="Name"
                  placeholder="Enter the name of the region"
                  error={form.formState.errors.name?.message}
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
              name="code"
              control={form.control}
              render={({ field }) => (
                <TextInput
                  label="Code"
                  placeholder="Enter the code of the region"
                  error={form.formState.errors.code?.message}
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
              name="address"
              control={form.control}
              render={({ field }) => (
                <TextInput
                  label="Address"
                  placeholder="Enter the full address"
                  error={form.formState.errors.address?.message}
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
              name="director_id"
              control={form.control}
              render={({ field }) => (
                <Select
                  label="Manager"
                  disabled={isBloodBankStaffLoading}
                  data={
                    staff?.items.map((staff) => ({
                      value: staff.id,
                      label: `${staff.first_name} ${staff.last_name} (${staff.email})`,
                    })) ?? []
                  }
                  searchable
                  placeholder="Select manager"
                  error={form.formState.errors.director_id?.message}
                  {...field}
                />
              )}
            />
          </Grid.Col>

          <Grid.Col span={6}>
            <Controller
              name="phone_number"
              control={form.control}
              render={({ field }) => (
                <PhoneNumber
                  label="Contact Number"
                  placeholder="Enter phone number"
                  error={form.formState.errors.phone_number?.message}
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
                {mode === 'create' ? 'Create' : 'Update'} Region
              </Button>
            </Flex>
          </Grid.Col>
        </Grid>
      </form>
    </div>
  );
}
