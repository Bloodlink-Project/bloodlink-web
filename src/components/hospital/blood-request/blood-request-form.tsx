import DetailHeader from '@/components/common/detail-header';
import {
  Button,
  Card,
  Flex,
  NumberInput,
  Select,
  Stack,
  Textarea,
  TextInput,
} from '@mantine/core';
import { IconCalendar } from '@tabler/icons-react';
import React from 'react';
import { Controller, useForm } from 'react-hook-form';
import { DateInput } from '@mantine/dates';
import { parseDate } from '@/shared/date';
import { BloodTypes, ComponentTypes } from '@/lib/schemas/common/types';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  BloodRequestSchema,
  bloodRequestSchema,
} from '@/lib/schemas/blood-request/blood-request.schema';

interface BloodRequestFormProps {
  mode: 'create' | 'update';
}

export default function BloodRequestFormComponent({
  mode,
}: BloodRequestFormProps) {
  const config = {
    title: mode === 'create' ? 'Request Blood Supply' : 'Update Blood Request',
    subTitle:
      mode === 'create'
        ? 'Send a new blood request to blood bank'
        : 'Update an existing blood request',
    showBack: true,
    backUrl: '/hospital/requests',
  };

  const {
    handleSubmit,
    register,
    setValue,
    control,
    formState: { errors },
  } = useForm<BloodRequestSchema>({
    resolver: zodResolver(bloodRequestSchema),
    defaultValues: {
      blood_type: '',
      component_type: '',
      units: 0,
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
                  name="blood_type"
                  control={control}
                  render={({ field: { name, value, onChange } }) => (
                    <Select
                      name={name}
                      placeholder="Blood Type"
                      label="Blood Type"
                      value={value}
                      className="w-1/2"
                      onChange={onChange}
                      withAsterisk
                      data={BloodTypes}
                      error={errors?.blood_type?.message}
                    />
                  )}
                />

                <Controller
                  name="component_type"
                  control={control}
                  render={({ field: { name, value, onChange } }) => (
                    <Select
                      name={name}
                      placeholder="Component Type"
                      label="Component Type"
                      value={value}
                      className="w-1/2"
                      withAsterisk
                      onChange={onChange}
                      data={ComponentTypes}
                      error={errors?.component_type?.message}
                    />
                  )}
                />
              </Flex>

              <Flex className="w-3/4 pr-4">
                <Controller
                  name="units"
                  control={control}
                  render={({ field: { name, value, onChange } }) => (
                    <NumberInput
                      name={name}
                      withAsterisk
                      label="Blood Units (in units/450ml)"
                      placeholder="Enter units"
                      value={value}
                      className="w-1/2"
                      onChange={onChange}
                      clampBehavior="strict"
                      min={1}
                      suffix=" units"
                      error={errors?.units?.message}
                    />
                  )}
                />
              </Flex>

              <Flex className="w-3/4 pr-4">
                <Controller
                  name="due_date"
                  control={control}
                  render={({ field: { name, value } }) => (
                    <DateInput
                      name={name}
                      withAsterisk
                      rightSection={<IconCalendar />}
                      label="Required By"
                      minDate={new Date()}
                      placeholder="Due Date"
                      value={value ? new Date(value) : null}
                      className="w-1/2"
                      onChange={(value) => {
                        setValue('due_date', parseDate(value));
                      }}
                      error={errors?.due_date?.message}
                    />
                  )}
                />
              </Flex>

              <Flex className="w-3/4 gap-4 mb-2">
                <Textarea
                  label="Additional Instructions (Optional)"
                  className="w-full"
                  minRows={4}
                  autosize
                  {...register('remark')}
                />
              </Flex>
            </Stack>
            <Button
              type="submit"
              className="ml-auto hover:bg-primary-400 transition-all"
            >
              Continue
            </Button>
          </Stack>
        </form>
      </Card>
    </Stack>
  );
}
