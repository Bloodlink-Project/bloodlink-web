import DetailHeader from '@/components/common/detail-header';
import { Button, Card, Flex, Select, Stack, TextInput } from '@mantine/core';
import React, { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAppSelector } from '@/lib/hooks';
import { useRouter } from '@/i18n/navigations';
import { notifications } from '@mantine/notifications';
import { BloodGroup, GenderTypes } from '@/lib/schemas/common/types';
import {
  useDonorReadQuery,
  useCreateDonorMutation,
  useUpdateDonorMutation,
} from '@/lib/api/donor/donor.api';
import { z } from 'zod';

const donorSchema = z.object({
  id: z.string().optional().nullable().default(null),
  first_name: z.string().min(1, { message: 'First name is required' }),
  last_name: z.string().min(1, { message: 'Last name is required' }),
  email: z.string().email({ message: 'Invalid email address' }),
  phone_number: z.string().optional().nullable(),
  gender: z.string().optional().nullable(),
  blood_group: z.nativeEnum(BloodGroup).optional().nullable(),
  is_eligible: z.boolean().optional().nullable(),
});

type DonorSchema = z.infer<typeof donorSchema>;

interface FormProps {
  mode: 'create' | 'update';
  id?: string;
}

export default function DonorFormComponent({ mode, id }: FormProps) {
  const config = {
    title:
      mode === 'create' ? 'Register New Donor' : 'Update Donor Information',
    subTitle:
      mode === 'create'
        ? 'Add new blood donor'
        : 'Update existing donor information',
    showBack: true,
    backUrl: '/bloodbank/donors',
  };

  const {
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<DonorSchema>({
    resolver: zodResolver(donorSchema),
    defaultValues: {
      first_name: '',
      last_name: '',
      email: '',
      gender: '',
      phone_number: '',
      blood_group: undefined,
      is_eligible: true,
    },
  });

  const user = useAppSelector((state) => state.auth.user);

  const { data: donor } = useDonorReadQuery(id ?? '', {
    skip: !user || !id,
  });

  const [createDonor, { isLoading: isCreatingDonor }] =
    useCreateDonorMutation();
  const [updateDonor, { isLoading: isUpdatingDonor }] =
    useUpdateDonorMutation();

  const router = useRouter();

  useEffect(() => {
    if (donor) {
      reset(donor);
    }
  }, [donor, reset]);

  const onSubmit = async (data: any) => {
    try {
      if (mode === 'update') {
        await updateDonor(data).unwrap();
        notifications.show({
          message: 'Donor updated successfully',
          color: 'green',
        });
      } else {
        await createDonor(data).unwrap();
        notifications.show({
          message: 'New donor added successfully',
          color: 'green',
        });
      }

      router.push('/bloodbank/donors');
    } catch (error) {
      notifications.show({
        message: 'Failed to create or update donor',
        color: 'red',
      });
      console.log(error);
    }
  };

  return (
    <Stack>
      <DetailHeader config={config} />

      <Card shadow="sm" radius="sm" p="lg">
        <form onSubmit={handleSubmit(onSubmit)}>
          <Stack>
            <Stack gap={'lg'}>
              <Flex className="w-3/4 gap-4">
                <Controller
                  name="first_name"
                  control={control}
                  render={({ field: { name, value, onChange } }) => (
                    <TextInput
                      name={name}
                      placeholder="First Name"
                      label="First Name"
                      value={value}
                      className="w-1/2"
                      onChange={onChange}
                      withAsterisk
                      error={errors?.first_name?.message}
                    />
                  )}
                />

                <Controller
                  name="last_name"
                  control={control}
                  render={({ field: { name, value, onChange } }) => (
                    <TextInput
                      name={name}
                      placeholder="Last Name"
                      label="Last Name"
                      value={value}
                      className="w-1/2"
                      onChange={onChange}
                      withAsterisk
                      error={errors?.last_name?.message}
                    />
                  )}
                />
              </Flex>

              <Flex className="w-3/4 gap-4">
                <Controller
                  name="email"
                  control={control}
                  render={({ field: { name, value, onChange } }) => (
                    <TextInput
                      name={name}
                      placeholder="Email"
                      label="Email"
                      type="email"
                      value={value}
                      className="w-1/2"
                      onChange={onChange}
                      withAsterisk
                      error={errors?.email?.message}
                    />
                  )}
                />

                <Controller
                  name="phone_number"
                  control={control}
                  render={({ field: { name, value, onChange } }) => (
                    <TextInput
                      name={name}
                      placeholder="Phone Number"
                      label="Phone Number"
                      value={value || ''}
                      className="w-1/2"
                      onChange={onChange}
                      error={errors?.phone_number?.message}
                    />
                  )}
                />
              </Flex>

              <Flex className="w-3/4 gap-4">
                <Controller
                  name="gender"
                  control={control}
                  render={({ field: { name, value, onChange } }) => (
                    <Select
                      name={name}
                      placeholder="Gender"
                      label="Gender"
                      value={value}
                      className="w-1/2"
                      withAsterisk
                      onChange={onChange}
                      data={GenderTypes}
                      error={errors?.gender?.message}
                    />
                  )}
                />

                <Controller
                  name="blood_group"
                  control={control}
                  render={({ field: { name, value, onChange } }) => (
                    <Select
                      name={name}
                      placeholder="Blood Group"
                      label="Blood Group"
                      value={value}
                      className="w-1/2"
                      onChange={onChange}
                      withAsterisk
                      error={errors?.blood_group?.message}
                      data={Object.values(BloodGroup)}
                    />
                  )}
                />
              </Flex>
            </Stack>

            <Button
              type="submit"
              loading={isCreatingDonor || isUpdatingDonor}
              disabled={isCreatingDonor || isUpdatingDonor}
              className="ml-auto hover:bg-primary-400 transition-all"
            >
              Submit
            </Button>
          </Stack>
        </form>
      </Card>
    </Stack>
  );
}
