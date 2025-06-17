'use client';

import DetailHeader from '@/components/common/detail-header';
import {
  Button,
  Card,
  Checkbox,
  Flex,
  Grid,
  Stack,
  TextInput,
} from '@mantine/core';
import React, { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  ActionString,
  ResourceString,
  RoleSchema,
  roleSchema,
} from '@/lib/schemas/role/role.schema';
import {
  hasPermission,
  humanReadablePermissions,
} from '@/lib/schemas/role/utils';
import {
  useCreateHospitalRoleMutation,
  useHospitalRoleReadQuery,
  useUpdateHospitalRoleMutation,
} from '@/lib/api/role/hospital-roles.api';
import { useAppDispatch, useAppSelector } from '@/lib/hooks';
import { notifications } from '@mantine/notifications';
import { useRouter } from '@/i18n/navigations';
import { hospitalSliceApi } from '@/lib/api/hospital/hospital.api';

interface HospitalRoleFormProps {
  mode: 'create' | 'update';
  id?: string;
}

export default function HospitalRoleFormComponent({
  id,
  mode,
}: HospitalRoleFormProps) {
  const config = {
    title: mode === 'create' ? 'Add Role' : 'Update Role and Permissions',
    subTitle:
      mode === 'create'
        ? 'Create new role and assign permissions'
        : 'Update existing role and permissions',
    showBack: true,
    backUrl: '/hospital/settings',
  };

  const {
    handleSubmit,
    control,
    formState: { errors },
    getValues,
    setValue,
    watch,
    reset,
  } = useForm<RoleSchema>({
    resolver: zodResolver(roleSchema),
    defaultValues: {
      name: '',
      permissions: {},
    },
  });

  const router = useRouter();

  const user = useAppSelector((state) => state.auth.user);
  const dispatch = useAppDispatch();

  const [createRole, { isLoading: isCreatingRole }] =
    useCreateHospitalRoleMutation();
  const [updateRole, { isLoading: isUpdatingRole }] =
    useUpdateHospitalRoleMutation();

  const { data: role, error } = useHospitalRoleReadQuery(id ?? '', {
    skip: mode === 'create' || !id || !user,
  });

  useEffect(() => {
    if (role) {
      reset(role);
    }
  }, [reset, role]);

  useEffect(() => {
    if (error && (error as any).status === 404) {
      notifications.show({
        message: 'Role not found',
        color: 'red',
      });
      router.push('/hospital/settings?tab=roles');
    }
  }, [error, router]);

  const onSubmit = async (data: any) => {
    try {
      if (mode === 'update') {
        await updateRole(data);
        notifications.show({
          message: 'Role updated successfully',
          color: 'green',
        });
      } else {
        await createRole({ ...data, hospital_id: user?.hospital?.id });
        notifications.show({
          message: 'New role created successfully',
          color: 'green',
        });
      }

      dispatch(
        hospitalSliceApi.util.invalidateTags([
          { type: 'hospital-roles', id: user?.hospital?.id ?? '' },
          { type: 'hospital-roles', id: 'LIST' },
        ])
      );

      router.push('/hospital/settings?tab=roles');
    } catch (error) {
      notifications.show({
        message: 'Failed to create or update role',
      });
      console.log(error);
    }
  };

  const onPermissionChange = (
    resource: string,
    action: string,
    enabled: boolean
  ) => {
    const prevPermissions = getValues('permissions');
    const prevResource = prevPermissions[resource] ?? [];
    let newResource = [...prevResource];

    if (enabled) {
      if (!newResource.includes(action)) {
        newResource.push(action);
      }
    } else {
      newResource = newResource.filter((a) => a !== action);
    }

    const newPermissions = {
      ...prevPermissions,
      [resource]: newResource,
    };

    setValue('permissions', newPermissions);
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
                  name="name"
                  control={control}
                  render={({ field: { name, value, onChange } }) => (
                    <TextInput
                      name={name}
                      placeholder="Role Name"
                      label="Role Name"
                      value={value}
                      className="w-1/2"
                      onChange={onChange}
                      withAsterisk
                      error={errors?.name?.message}
                    />
                  )}
                />
              </Flex>

              <Grid columns={3} mt="lg">
                {humanReadablePermissions.map((permission) => (
                  <Grid.Col span={1} key={permission.value}>
                    <Checkbox
                      checked={hasPermission(
                        watch('permissions') as Record<
                          ResourceString,
                          ActionString[]
                        >,
                        permission.resource,
                        permission.action
                      )}
                      label={permission.label}
                      className="w-full"
                      onChange={(event) => {
                        onPermissionChange(
                          permission.resource,
                          permission.action,
                          event.currentTarget.checked
                        );
                      }}
                    />
                  </Grid.Col>
                ))}
              </Grid>
            </Stack>
            <Button
              type="submit"
              loading={isCreatingRole || isUpdatingRole}
              disabled={isCreatingRole || isUpdatingRole}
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
