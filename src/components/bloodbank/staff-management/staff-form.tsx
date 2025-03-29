import DetailHeader from '@/components/common/detail-header';
import { Button, Card, Flex, Select, Stack, TextInput } from '@mantine/core';
import React from 'react';
import { Controller, useForm } from 'react-hook-form';
import { GenderTypes, RoleTypes } from '@/lib/schemas/common/types';
import { zodResolver } from '@hookform/resolvers/zod';
import { staffSchema, StaffSchema } from '@/lib/schemas/staff/staff.schema';
import PhoneNumber from '@/components/common/phone-input/phone-input';

interface StaffFormProps {
  mode: 'create' | 'update';
}

export default function BloodbankStaffFormComponent({ mode }: StaffFormProps) {
  const config = {
    title: mode === 'create' ? 'Add Staff' : 'Update Staff Info',
    subTitle:
      mode === 'create'
        ? 'Send invite to new staff member'
        : 'Update existing staff information',
    showBack: true,
    backUrl: '/bloodbank/settings',
  };

  const {
    handleSubmit,
    register,
    control,
    formState: { errors },
  } = useForm<StaffSchema>({
    resolver: zodResolver(staffSchema),
    defaultValues: {
      first_name: '',
      last_name: '',
      role: '',
      gender: '',
      phone_number: '',
    },
  });

  const onSubmit = () => {};

  return (
    <Stack>
      <DetailHeader config={config} />

      <Card shadow="sm" radius="sm" p="lg">
        <form onSubmit={handleSubmit(onSubmit)}>
          <Stack>
            <Stack gap={'lg'}>
              <Flex className="w-3/4 gap-4">
                <TextInput
                  label="Reference No"
                  placeholder="AUTO-GENERATED"
                  className="w-1/2"
                  disabled
                  {...register('id')}
                />
              </Flex>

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

              <Flex className="w-3/4 pr-4">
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
              </Flex>

              <Flex className="w-3/4 pr-4">
                <Controller
                  name="role"
                  control={control}
                  render={({ field: { name, value, onChange } }) => (
                    <PhoneNumber
                      name={name}
                      placeholder="Phone Number"
                      label="Phone Number"
                      value={value}
                      className="w-1/2"
                      withAsterisk
                      onChange={onChange}
                      error={errors?.role?.message}
                    />
                  )}
                />
              </Flex>

              <Flex className="w-3/4 pr-4">
                <Controller
                  name="role"
                  control={control}
                  render={({ field: { name, value, onChange } }) => (
                    <Select
                      name={name}
                      placeholder="Role"
                      label="Role"
                      value={value}
                      className="w-1/2"
                      withAsterisk
                      onChange={onChange}
                      data={RoleTypes}
                      error={errors?.role?.message}
                    />
                  )}
                />
              </Flex>
            </Stack>
            <Button
              type="submit"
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
