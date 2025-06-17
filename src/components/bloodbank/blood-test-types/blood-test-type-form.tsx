import DetailHeader from '@/components/common/detail-header';
import {
  Button,
  Card,
  Flex,
  Grid,
  Select,
  Stack,
  TextInput,
} from '@mantine/core';
import React, { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { useAppSelector } from '@/lib/hooks';
import { useRouter } from '@/i18n/navigations';
import { notifications } from '@mantine/notifications';
import {
  bloodTestTypeSchema,
  BloodTestTypeSchema,
} from '@/lib/schemas/blood-tests/blood-tests.schema';
import {
  useBloodTestTypeReadQuery,
  useCreateBloodTestTypeMutation,
  useUpdateBloodTestTypeMutation,
} from '@/lib/api/blood-test/blood-test-type.api';
import {
  FieldType,
  FieldTypes,
  TestVerdictTypes,
} from '@/lib/schemas/common/types';
import { IconTrash } from '@tabler/icons-react';

interface FormProps {
  mode: 'create' | 'update';
  id?: string;
}

export default function BloodTestTypeFormComponent({ mode, id }: FormProps) {
  const config = {
    title: mode === 'create' ? 'Add Blood Test Type' : 'Update Blood Test Type',
    subTitle:
      mode === 'create'
        ? 'Add new blood test type'
        : 'Update existing blood test type fields',
    showBack: true,
    backUrl: '/bloodbank/blood-test-types',
  };

  const {
    handleSubmit,
    reset,
    setValue,
    getValues,
    control,
    formState: { errors },
  } = useForm<BloodTestTypeSchema>({
    resolver: zodResolver(bloodTestTypeSchema),
    defaultValues: {
      name: '',
      fields: {},
    },
  });

  const user = useAppSelector((state) => state.auth.user);

  const { data: testType } = useBloodTestTypeReadQuery(id ?? '', {
    skip: !user || !id,
  });

  const [createTestType, { isLoading: isCreatingTestType }] =
    useCreateBloodTestTypeMutation();
  const [updateTestType, { isLoading: isUpdatingTestType }] =
    useUpdateBloodTestTypeMutation();

  const router = useRouter();

  useEffect(() => {
    if (testType) {
      reset(testType);
    }
  }, [testType, reset]);

  const onSubmit = async (data: any) => {
    try {
      if (mode === 'update') {
        await updateTestType({
          ...data,
          role_id: data.role,
          fields: {
            ...data.fields,
            verdict: {
              name: 'Verdict',
              type: FieldType.SELECT,
              options: TestVerdictTypes.map((type) => ({
                value: type,
                label: type,
              })),
            },
          },
        }).unwrap();
        notifications.show({
          message: 'Blood test type updated successfully',
          color: 'green',
        });
      } else {
        await createTestType({
          ...data,
          role_id: data.role,
          verdict: {
            name: 'Verdict',
            type: FieldType.SELECT,
            options: TestVerdictTypes.map((type) => ({
              value: type,
              label: type,
            })),
          },
        }).unwrap();
        notifications.show({
          message: 'New blood test type added successfully',
          color: 'green',
        });
      }

      router.push('/bloodbank/blood-test-types');
    } catch (error) {
      notifications.show({
        message: 'Failed to create or update blood test type',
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
                  name="name"
                  control={control}
                  render={({ field: { name, value, onChange } }) => (
                    <TextInput
                      name={name}
                      placeholder="Test Name"
                      label="Test Name"
                      value={value}
                      className="w-1/2"
                      onChange={onChange}
                      withAsterisk
                      error={errors?.name?.message}
                    />
                  )}
                />
              </Flex>
            </Stack>

            <Controller
              name="fields"
              control={control}
              render={({ field: { value, onChange } }) => {
                return (
                  <>
                    {Object.keys(value).map((key, index) => {
                      const options = value[key]?.['options'] || [];

                      return (
                        <Grid
                          columns={13}
                          className="w-3/4 gap-4 items-end"
                          key={`${index}`}
                        >
                          <Grid.Col
                            span={4}
                            className="flex items-center gap-4"
                          >
                            <TextInput
                              placeholder="Field Name"
                              label="Field Name"
                              value={value[key]?.['name'] ?? ''}
                              onChange={(e) => {
                                const newFields = { ...value };
                                newFields[key] = {
                                  ...newFields[key],
                                  name: e.target.value,
                                };
                                onChange(newFields);
                              }}
                              className="w-full"
                              withAsterisk
                            />
                          </Grid.Col>

                          <Grid.Col
                            span={4}
                            className="flex items-center gap-4"
                          >
                            <Select
                              placeholder="Field Type"
                              label="Field Type"
                              value={value[key]?.['type'] ?? ''}
                              onChange={(type) => {
                                const newFields = { ...value };
                                newFields[key] = {
                                  ...newFields[key],
                                  type: type ?? '',
                                };
                                onChange(newFields);
                              }}
                              className="w-full"
                              data={FieldTypes}
                            />
                          </Grid.Col>

                          <Grid.Col
                            span={4}
                            className="flex items-center gap-4"
                          >
                            {value[key]?.['type'] === FieldType.SELECT && (
                              <TextInput
                                placeholder="Options (Comma separated)"
                                label="Options"
                                value={
                                  Array.isArray(options)
                                    ? typeof options[0] === 'object'
                                      ? options
                                          .map((o: any) => o.value)
                                          .join(',')
                                      : options.join(',')
                                    : ''
                                }
                                onChange={(e) => {
                                  const newFields = { ...value };
                                  newFields[key] = {
                                    ...newFields[key],
                                    options: e.target.value
                                      ?.split(',')
                                      .map((opt) => ({
                                        value: opt,
                                        label: opt,
                                      })),
                                  };
                                  onChange(newFields);
                                }}
                                className="w-full"
                              />
                            )}
                          </Grid.Col>

                          <Grid.Col
                            span={1}
                            className="flex items-center justify-center"
                          >
                            <div
                              className="group rounded-full p-2 bg-[#ffece6] hover:bg-[#df2804] cursor-pointer"
                              onClick={() => {
                                const newFields = { ...value };
                                delete newFields[key];
                                onChange(newFields);
                              }}
                            >
                              <IconTrash
                                color="#df2804"
                                className="group-hover:hidden"
                              />
                              <IconTrash
                                color="#fff"
                                className="hidden group-hover:block"
                              />
                            </div>
                          </Grid.Col>
                        </Grid>
                      );
                    })}
                  </>
                );
              }}
            />

            <div>
              <Button
                type="button"
                loading={isCreatingTestType || isUpdatingTestType}
                disabled={isCreatingTestType || isUpdatingTestType}
                className="ml-auto hover:bg-primary-400 transition-all"
                onClick={() =>
                  setValue('fields', {
                    ...getValues('fields'),
                    [`field-${Date.now()}`]: {
                      name: '',
                      type: '',
                      options: [],
                    },
                  })
                }
              >
                Add Field
              </Button>
            </div>

            <Button
              type="submit"
              loading={isCreatingTestType || isUpdatingTestType}
              disabled={isCreatingTestType || isUpdatingTestType}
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
