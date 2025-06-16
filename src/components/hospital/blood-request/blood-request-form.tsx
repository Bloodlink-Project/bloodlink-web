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
  Title,
} from '@mantine/core';
import { IconCalendar, IconX } from '@tabler/icons-react';
import React, { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { DatePickerInput } from '@mantine/dates';
import {
  BloodRequestPriority,
  BloodTypes,
  ComponentTypes,
  PriorityTypes,
} from '@/lib/schemas/common/types';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  BloodRequestSchema,
  bloodRequestSchema,
} from '@/lib/schemas/blood-request/blood-request.schema';
import { useAppSelector } from '@/lib/hooks';
import {
  useBloodRequestReadQuery,
  useCreateBloodRequestMutation,
  useUpdateBloodRequestMutation,
} from '@/lib/api/blood-request/blood-request.api';
import { useRouter } from '@/i18n/navigations';
import { notifications } from '@mantine/notifications';
import { mergeBloodRequestItems } from './utils';

interface BloodRequestFormProps {
  mode: 'create' | 'update';
  id?: string;
}

export default function BloodRequestFormComponent({
  mode,
  id,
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

  const user = useAppSelector((state) => state.auth.user);

  const { data: bloodRequest } = useBloodRequestReadQuery(id ?? '', {
    skip: !user || !id,
  });

  const {
    handleSubmit,
    register,
    control,
    getValues,
    formState: { errors },
    reset,
  } = useForm<BloodRequestSchema>({
    resolver: zodResolver(bloodRequestSchema),
    defaultValues: {
      hospital_id: user?.hospital?.id ?? '',
      due_date: '',
      items: [
        {
          blood_group: '',
          component_type: '',
          quantity: 1,
          priority: BloodRequestPriority.MEDIUM,
        },
      ],
      remark: '',
    },
  });

  const [createRequest, { isLoading: isCreatingRequest }] =
    useCreateBloodRequestMutation();
  const [updateRequest, { isLoading: isUpdatingRequest }] =
    useUpdateBloodRequestMutation();

  const router = useRouter();

  useEffect(() => {
    if (bloodRequest) {
      reset({
        ...bloodRequest,
        items: bloodRequest.items || [
          {
            blood_group: '',
            component_type: '',
            quantity: 1,
            priority: BloodRequestPriority.MEDIUM,
          },
        ],
      });
    }
  }, [bloodRequest, reset]);

  const onSubmit = async (formData: any) => {
    const data = {
      ...formData,
      items: mergeBloodRequestItems(formData.items ?? []),
    };

    try {
      if (mode === 'update') {
        await updateRequest({
          ...data,
          hospital_id: data?.hospital_id ?? user?.hospital?.id ?? '',
          request_id: id,
        }).unwrap();
        notifications.show({
          message: 'Blood request updated successfully',
          color: 'green',
        });
      } else {
        await createRequest({
          ...data,
          hospital_id: user?.hospital?.id ?? '',
        }).unwrap();
        notifications.show({
          message: 'New blood request sent successfully',
          color: 'green',
        });
      }

      router.push('/hospital/requests');
    } catch (error) {
      notifications.show({
        message: 'Failed to create or update blood request',
      });
      console.log(error);
    }
  };

  const handleItemChange = ({
    index,
    value,
    prev,
    onChange,
  }: {
    index: number;
    value: any;
    prev: {
      blood_group?: string | undefined;
      component_type?: string | undefined;
      quantity?: number | undefined;
    };
    onChange: (value: any) => void;
  }) => {
    const updatedItems = [...(getValues('items') || [])];
    updatedItems[index] = {
      ...prev,
      ...value,
    };
    onChange(updatedItems);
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

              <Flex className="w-3/4">
                <Controller
                  name="due_date"
                  control={control}
                  render={({ field: { name, value, onChange } }) => (
                    <DatePickerInput
                      name={name}
                      withAsterisk
                      rightSection={<IconCalendar />}
                      label="Required By"
                      minDate={new Date()}
                      placeholder="Due Date"
                      value={value ? new Date(value) : null}
                      className="w-1/2"
                      onChange={(date) => {
                        onChange(date?.toISOString());
                      }}
                      error={errors?.due_date?.message}
                    />
                  )}
                />
              </Flex>

              <Flex className="w-3/4">
                <Title size={'lg'}>Items</Title>
              </Flex>

              <Controller
                name="items"
                control={control}
                render={({ field: { value, onChange } }) => {
                  return (
                    <div className="space-y-4">
                      {value.map((item, index) => (
                        <Flex
                          key={`blood_unit_${index}`}
                          className="items-end gap-4"
                        >
                          <Select
                            placeholder="Blood Type"
                            label="Blood Type"
                            value={item?.blood_group}
                            className="w-1/2"
                            onChange={(value) => {
                              handleItemChange({
                                index,
                                value: { blood_group: value },
                                prev: item,
                                onChange,
                              });
                            }}
                            withAsterisk
                            data={BloodTypes}
                            error={errors?.items?.[index]?.blood_group?.message}
                          />

                          <Select
                            placeholder="Component Type"
                            label="Component Type"
                            value={item?.component_type}
                            className="w-1/2"
                            withAsterisk
                            onChange={(value) => {
                              handleItemChange({
                                index,
                                value: { component_type: value },
                                prev: item,
                                onChange,
                              });
                            }}
                            data={ComponentTypes}
                            error={
                              errors?.items?.[index]?.component_type?.message
                            }
                          />

                          <NumberInput
                            withAsterisk
                            label="Blood Units (in units/450ml)"
                            placeholder="Enter units"
                            value={item?.quantity}
                            className="w-1/2"
                            onChange={(value) => {
                              handleItemChange({
                                index,
                                value: { quantity: value },
                                prev: item,
                                onChange,
                              });
                            }}
                            clampBehavior="strict"
                            min={1}
                            suffix=" units"
                            error={errors?.items?.[index]?.quantity?.message}
                          />

                          <Select
                            placeholder="Priority"
                            label="Priority"
                            value={item?.priority}
                            className="w-1/2"
                            withAsterisk
                            onChange={(value) => {
                              handleItemChange({
                                index,
                                value: { priority: value },
                                prev: item,
                                onChange,
                              });
                            }}
                            data={PriorityTypes}
                            error={errors?.items?.[index]?.priority?.message}
                          />

                          <div>
                            <IconX
                              className="cursor-pointer hover:text-red-500"
                              size={24}
                              onClick={() => {
                                const updatedItems = [
                                  ...(getValues('items') || []),
                                ];
                                updatedItems.splice(index, 1);
                                onChange(updatedItems);
                              }}
                            />
                          </div>
                        </Flex>
                      ))}

                      <Button
                        variant="outline"
                        type="button"
                        loading={isCreatingRequest || isUpdatingRequest}
                        disabled={isCreatingRequest || isUpdatingRequest}
                        className="mt-4 hover:bg-primary-400 transition-all"
                        onClick={() => {
                          onChange([
                            ...value,
                            {
                              blood_group: '',
                              component_type: '',
                              quantity: 1,
                              priority: BloodRequestPriority.MEDIUM,
                            },
                          ]);
                        }}
                      >
                        Add Another Item
                      </Button>
                    </div>
                  );
                }}
              />

              <Flex className="w-3/4 gap-4 my-6">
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
              loading={isCreatingRequest || isUpdatingRequest}
              disabled={isCreatingRequest || isUpdatingRequest}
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
