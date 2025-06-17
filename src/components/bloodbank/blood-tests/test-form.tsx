'use client';
import { useRouter } from '@/i18n/navigations';
import { useBloodTestTypeListQuery } from '@/lib/api/blood-test/blood-test-type.api';
import {
  useBloodTestReadQuery,
  useCreateBloodTestMutation,
  useUpdateBloodTestMutation,
} from '@/lib/api/blood-test/blood-test.api';
import { useDonationReadQuery } from '@/lib/api/donation/donation.api';
import { useAppSelector } from '@/lib/hooks';
import {
  bloodTestSchema,
  BloodTestSchema,
} from '@/lib/schemas/blood-tests/blood-tests.schema';
import { FieldType } from '@/lib/schemas/common/types';
import { Donation } from '@/lib/schemas/donation/donation.schema';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Button,
  Flex,
  Grid,
  NumberInput,
  Select,
  TextInput,
  Title,
  Tooltip,
} from '@mantine/core';
import { DatePickerInput } from '@mantine/dates';
import { notifications } from '@mantine/notifications';
import React, { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';

export default function TestForm({
  id,
  donation,
  onSubmit,
}: {
  id: string;
  donation?: Donation;
  onSubmit?: () => void;
}) {
  const form = useForm<BloodTestSchema>({
    resolver: zodResolver(bloodTestSchema),
    defaultValues: {
      donation_id: donation?.id ?? '',
      test_type_id: '',
      tested_at: new Date().toISOString(),
      result: {},
    },
  });

  const router = useRouter();
  const user = useAppSelector((state) => state.auth.user);

  const { data: test } = useBloodTestReadQuery(id ?? '', {
    skip: id === '+' || !id || !user,
  });

  const { data: testTypes, isLoading: isTestTypeLoading } =
    useBloodTestTypeListQuery(undefined, {
      skip: !user,
    });

  const { data: donationData } = useDonationReadQuery(test?.donation_id ?? '', {
    skip: !!donation || !user || !test?.donation_id,
  });

  const [createTest, { isLoading: isCreating }] = useCreateBloodTestMutation();
  const [updateTest, { isLoading: isUpdating }] = useUpdateBloodTestMutation();

  const handleSubmit = async (data: any) => {
    const mode = id === '+' ? 'create' : 'update';

    try {
      if (mode === 'update') {
        await updateTest(data);
        notifications.show({
          message: 'Test updated successfully',
          color: 'green',
        });
      } else {
        await createTest(data);
        notifications.show({
          message: 'Test created successfully',
          color: 'green',
        });
      }

      router.push(`/bloodbank/donations/detail/${data.donation_id}`);

      if (onSubmit) {
        onSubmit();
      }
    } catch (error) {
      notifications.show({
        message: 'Failed to create or update donation',
      });
      console.log(error);
    }
  };

  useEffect(() => {
    if (test) {
      form.reset({
        ...test,
        tested_at: new Date(test.tested_at).toISOString(),
      });
    }
  }, [user, form, test, donationData]);

  const testType =
    testTypes?.items?.find((type) => type.id === form.watch('test_type_id'))
      ?.fields || {};

  return (
    <div className=" rounded-lg">
      <form onSubmit={form.handleSubmit(handleSubmit)}>
        <Grid gutter="lg">
          <Grid.Col
            span={{
              base: 12,
              sm: 6,
            }}
          >
            <Controller
              name="donation_id"
              control={form.control}
              render={({ field: { name } }) => (
                <Tooltip label={donation?.id ?? donationData?.id}>
                  <Select
                    name={name}
                    placeholder="Donation"
                    label="Donation"
                    value={donation?.id ?? donationData?.id ?? ''}
                    withAsterisk
                    error={form.formState.errors?.donation_id?.message}
                    data={[
                      {
                        value: donation ? donation.id : donationData?.id ?? '',
                        label: donation
                          ? `${donation.blood_group} (${donation.quantity} ml)`
                          : donationData
                          ? `${donationData?.blood_group} (${donationData?.quantity} ml)`
                          : '',
                      },
                    ]}
                  />
                </Tooltip>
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
              name="test_type_id"
              control={form.control}
              render={({ field }) => (
                <Select
                  label="Test Type"
                  disabled={isTestTypeLoading}
                  data={
                    testTypes?.items.map((type) => ({
                      value: type.id,
                      label: type.name,
                    })) ?? []
                  }
                  searchable
                  placeholder="Select test type"
                  withAsterisk
                  error={form.formState.errors.test_type_id?.message}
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
              name="tested_at"
              control={form.control}
              render={({ field }) => (
                <DatePickerInput
                  label="Date of Test"
                  withAsterisk
                  placeholder="Select date of test"
                  value={field.value ? new Date(field.value) : null}
                  onChange={(date) => {
                    field.onChange(date?.toISOString());
                  }}
                  error={form.formState.errors.tested_at?.message}
                />
              )}
            />
          </Grid.Col>

          <Grid.Col
            span={{
              base: 12,
            }}
          >
            <Title order={4}>Test Results</Title>
          </Grid.Col>

          <Grid.Col
            span={{
              base: 12,
            }}
          >
            <Controller
              name="result"
              control={form.control}
              render={({ field: { value, onChange } }) => {
                return (
                  <Flex direction="column" className="w-full gap-4">
                    {Object.keys(testType).map((key, index) => {
                      const fieldName = testType[key]?.name || '';
                      const fieldType = testType[key]?.type || '';

                      return (
                        <Flex
                          className="w-3/4 gap-4 items-end"
                          key={`${index}`}
                        >
                          {fieldType === FieldType.TEXT && (
                            <TextInput
                              placeholder={fieldName}
                              label={fieldName}
                              value={value[key]?.['value'] || ''}
                              onChange={(e) => {
                                const newResults = { ...value };
                                newResults[key] = {
                                  ...newResults[key],
                                  value: e.target.value,
                                };
                                onChange(newResults);
                              }}
                              className="w-full"
                              withAsterisk
                            />
                          )}
                          {fieldType === FieldType.NUMBER && (
                            <NumberInput
                              placeholder={fieldName}
                              label={fieldName}
                              value={value[key]?.['value'] || ''}
                              onChange={(v) => {
                                const newResults = { ...value };
                                newResults[key] = {
                                  ...newResults[key],
                                  value: v ?? '',
                                };
                                onChange(newResults);
                              }}
                              className="w-full"
                              withAsterisk
                            />
                          )}
                          {fieldType === FieldType.DATE && (
                            <DatePickerInput
                              placeholder={fieldName}
                              label={fieldName}
                              value={
                                new Date(value[key]?.['value'] ?? new Date())
                              }
                              onChange={(v) => {
                                const newResults = { ...value };
                                newResults[key] = {
                                  ...newResults[key],
                                  value: v ?? '',
                                };
                                onChange(newResults);
                              }}
                              className="w-full"
                              withAsterisk
                            />
                          )}
                          {fieldType === FieldType.SELECT && (
                            <Select
                              placeholder={fieldName}
                              label={fieldName}
                              value={value[key]?.['value'] || ''}
                              onChange={(v) => {
                                const newResults = { ...value };
                                newResults[key] = {
                                  ...newResults[key],
                                  value: v ?? '',
                                };
                                onChange(newResults);
                              }}
                              className="w-full"
                              withAsterisk
                              data={
                                testType[key]?.['options']?.map((o) => ({
                                  value: o.value.trim(),
                                  label: o.label.trim(),
                                })) ?? []
                              }
                            />
                          )}
                        </Flex>
                      );
                    })}
                  </Flex>
                );
              }}
            />
          </Grid.Col>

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
                {id === '+' ? 'Record' : 'Update'} Test
              </Button>
            </Flex>
          </Grid.Col>
        </Grid>
      </form>
    </div>
  );
}
