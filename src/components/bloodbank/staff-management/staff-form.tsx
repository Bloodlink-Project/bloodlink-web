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
import {
  bloodBankStaffSchema,
  BloodBankStaffSchema,
} from '@/lib/schemas/staff/staff.schema';
import PhoneNumber from '@/components/common/phone-input/phone-input';
import { useBloodBankRolesListQuery } from '@/lib/api/role/bloodbank-roles.api';
import { useAppSelector } from '@/lib/hooks';
import {
  useUpdateBloodBankStaffMutation,
  useBloodBankStaffReadQuery,
  useCreateBloodBankStaffMutation,
} from '@/lib/api/bloodbank-staff/bloodbank-staff.api';
import { useRouter } from '@/i18n/navigations';
import { notifications } from '@mantine/notifications';
import { useRegionListQuery } from '@/lib/api/region/region.api';
import { cleanData } from '@/components/common/utils';
import { useDonationCentersListQuery } from '@/lib/api/donation-centers/donation-centers.api';

interface StaffFormProps {
  mode: 'create' | 'update';
  id?: string;
}

export default function BloodBankStaffFormComponent({
  mode,
  id,
}: StaffFormProps) {
  const config = {
    title: mode === 'create' ? 'Add Staff' : 'Update Staff Info',
    subTitle:
      mode === 'create'
        ? 'Send invite to new staff member'
        : 'Update existing staff information',
    showBack: true,
    backUrl: '/bloodbank/settings?tab=staff',
  };

  const {
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<BloodBankStaffSchema>({
    resolver: zodResolver(bloodBankStaffSchema),
    defaultValues: {
      first_name: '',
      last_name: '',
      role: '',
      gender: '',
      phone_number: '+251',
      email: '',
      region_id: '',
      collection_center_id: '',
    },
  });

  const user = useAppSelector((state) => state.auth.user);
  const { data: roles, isLoading: isRoleLoading } = useBloodBankRolesListQuery(
    undefined,
    {
      skip: !user,
    }
  );
  const { data: regions, isLoading: isRegionLoading } = useRegionListQuery(
    undefined,
    {
      skip: !user,
    }
  );
  const { data: collectionCenters, isLoading: isCollectionCenterLoading } =
    useDonationCentersListQuery(undefined, {
      skip: !user,
    });
  const { data: staff } = useBloodBankStaffReadQuery(id ?? '', {
    skip: !user || !id,
  });

  const [createStaff, { isLoading: isCreatingStaff }] =
    useCreateBloodBankStaffMutation();
  const [updateStaff, { isLoading: isUpdatingStaff }] =
    useUpdateBloodBankStaffMutation();

  const router = useRouter();

  useEffect(() => {
    if (staff) {
      reset({
        ...staff,
        role: staff?.role?.id ?? '',
        region_id: staff?.region?.id ?? '',
        collection_center_id: staff?.collection_center?.id ?? '',
      });
    }
  }, [staff, reset]);

  const onSubmit = async (data: any) => {
    const cleaned = cleanData(data);

    try {
      if (mode === 'update') {
        await updateStaff({ ...cleaned, role_id: cleaned.role }).unwrap();
        notifications.show({
          message: 'User information updated successfully',
          color: 'green',
        });
      } else {
        await createStaff({ ...cleaned, role_id: cleaned.role }).unwrap();
        notifications.show({
          message: 'New user added successfully',
          color: 'green',
        });
      }

      router.push('/bloodbank/settings?tab=staff');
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

              <Flex className="w-3/4 gap-4">
                <Controller
                  name="region_id"
                  disabled={isRegionLoading}
                  control={control}
                  render={({ field: { name, value, onChange } }) => (
                    <Flex className="w-1/2" align={'end'} gap={'lg'}>
                      <Tooltip
                        label="Please create region in settings before assigning"
                        hidden={
                          !isRegionLoading &&
                          regions?.items &&
                          regions?.items?.length > 0
                        }
                      >
                        <Select
                          name={name}
                          placeholder="Region"
                          label="Region"
                          value={value}
                          withAsterisk
                          className="w-full"
                          onChange={onChange}
                          data={regions?.items?.map((region) => ({
                            label: region.name,
                            value: region.id,
                          }))}
                          error={errors?.region_id?.message}
                        />
                      </Tooltip>
                      {isRegionLoading && <Loader size={'sm'} />}
                    </Flex>
                  )}
                />

                <Controller
                  name="collection_center_id"
                  disabled={isRegionLoading}
                  control={control}
                  render={({ field: { name, value, onChange } }) => (
                    <Flex className="w-1/2" align={'end'} gap={'lg'}>
                      <Tooltip
                        label="Please create collection center before assigning"
                        hidden={
                          !isRegionLoading &&
                          regions?.items &&
                          regions?.items?.length > 0
                        }
                      >
                        <Select
                          name={name}
                          placeholder="Collection Center"
                          label="Collection Center"
                          value={value}
                          withAsterisk
                          className="w-full"
                          onChange={onChange}
                          data={collectionCenters?.items?.map(
                            (collectionCenter) => ({
                              label: collectionCenter.name,
                              value: collectionCenter.id,
                            })
                          )}
                          error={errors?.collection_center_id?.message}
                        />
                      </Tooltip>
                      {isCollectionCenterLoading && <Loader size={'sm'} />}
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
