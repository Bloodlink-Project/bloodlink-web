'use client';

import DetailHeader from '@/components/common/detail-header';
import {
  Button,
  Card,
  Flex,
  Loader,
  Select,
  Stack,
  TextInput,
  Tooltip,
} from '@mantine/core';
import React, { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { GenderTypes } from '@/lib/schemas/common/types';
import { zodResolver } from '@hookform/resolvers/zod';
import { staffSchema, StaffSchema } from '@/lib/schemas/staff/staff.schema';
import PhoneNumber from '@/components/common/phone-input/phone-input';
import { useAppSelector } from '@/lib/hooks';
import {
  useCreateHospitalStaffMutation,
  useGetHospitalRolesQuery,
  useGetHospitalUserQuery,
  useUpdateHospitalStaffMutation,
} from '@/lib/api/hospital/hospital.api';
import { notifications } from '@mantine/notifications';
import { useRouter } from '@/i18n/navigations';

interface StaffFormProps {
  mode: 'create' | 'update';
  id: string;
}

export default function HospitalStaffFormComponent({
  id,
  mode,
}: StaffFormProps) {
  const config = {
    title: mode === 'create' ? 'Add Staff' : 'Update Staff Info',
    subTitle:
      mode === 'create'
        ? 'Send invite to new staff member'
        : 'Update existing staff information',
    showBack: true,
    backUrl: '/hospital/settings?tab=staff',
  };

  const {
    handleSubmit,
    register,
    control,
    reset,
    formState: { errors },
  } = useForm<StaffSchema>({
    resolver: zodResolver(staffSchema),
    defaultValues: {
      first_name: '',
      last_name: '',
      email: '',
      role: '',
      gender: '',
      phone_number: '',
    },
  });

  const user = useAppSelector((state) => state.auth.user);
  const { data: roles, isLoading: isRoleLoading } = useGetHospitalRolesQuery(
    { hospitalId: user?.hospital?.id || '' },
    {
      skip: !user || !user?.hospital?.id,
    }
  );

  const { data: staff } = useGetHospitalUserQuery(
    { hospitalId: user?.hospital?.id || '', staffId: id },
    {
      skip: !user || !user?.hospital?.id,
    }
  );

  const [createStaff, { isLoading: isCreatingStaff }] =
    useCreateHospitalStaffMutation();
  const [updateStaff, { isLoading: isUpdatingStaff }] =
    useUpdateHospitalStaffMutation();

  const router = useRouter();

  useEffect(() => {
    if (staff) {
      reset({ ...staff, role: staff?.role?.id ?? '' });
    }
  }, [staff, reset]);

  const onSubmit = async (data: any) => {
    try {
      if (mode === 'update') {
        await updateStaff({
          hospitalId: user?.hospital?.id ?? '',
          staffId: id,
          data: { ...data, role_id: data.role },
        });
        notifications.show({
          message: 'User information updated successfully',
          color: 'green',
        });
      } else {
        console.log({
          hospitalId: user?.hospital?.id ?? '',
          data: { ...data, role_id: data.role },
        });
        await createStaff({
          hospitalId: user?.hospital?.id ?? '',
          data: { ...data, role_id: data.role },
        });
        notifications.show({
          message: 'New user added successfully',
          color: 'green',
        });
      }

      router.push('/hospital/settings?tab=staff');
    } catch (error) {
      notifications.show({
        message: 'Failed to create or update user',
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
                    <PhoneNumber
                      name={name}
                      placeholder="Phone Number"
                      label="Phone Number"
                      value={value}
                      className="w-1/2"
                      withAsterisk
                      onChange={onChange}
                      error={errors?.phone_number?.message}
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
                  disabled={isRoleLoading}
                  control={control}
                  render={({ field: { name, value, onChange } }) => (
                    <Flex className="w-1/2" align={'end'} gap={'lg'}>
                      <Tooltip
                        label="Please create roles in settings before assigning"
                        hidden={
                          !isRoleLoading &&
                          roles?.items &&
                          roles?.items?.length > 0
                        }
                      >
                        <Select
                          name={name}
                          placeholder="Role"
                          label="Role"
                          value={value}
                          withAsterisk
                          className="w-full"
                          onChange={onChange}
                          data={roles?.items?.map((role) => ({
                            label: role.name,
                            value: role.id,
                          }))}
                          error={errors?.role?.message}
                        />
                      </Tooltip>
                      {isRoleLoading && <Loader size={'sm'} />}
                    </Flex>
                  )}
                />
              </Flex>
            </Stack>
            <Button
              type="submit"
              loading={isCreatingStaff || isUpdatingStaff}
              disabled={isCreatingStaff || isUpdatingStaff}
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
