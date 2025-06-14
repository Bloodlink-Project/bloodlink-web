'use client';
import { useRouter } from '@/i18n/navigations';
import {
  useBloodUnitReadQuery,
  useCreateBloodUnitMutation,
  useUpdateBloodUnitMutation,
} from '@/lib/api/blood-unit/blood-unit.api';
import { useDonationReadQuery } from '@/lib/api/donation/donation.api';
import { useAppSelector } from '@/lib/hooks';
import {
  bloodUnitSchema,
  BloodUnitSchema,
} from '@/lib/schemas/blood-units/blood-units.schema';
import {
  ComponentType,
  ComponentTypes,
  OwningEntityType,
} from '@/lib/schemas/common/types';
import { Donation } from '@/lib/schemas/donation/donation.schema';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Button,
  Flex,
  Grid,
  NumberInput,
  Select,
  Tooltip,
} from '@mantine/core';
import { DatePickerInput } from '@mantine/dates';
import { notifications } from '@mantine/notifications';
import React, { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { getExpectedComponentVolumeRange } from './utils';

export default function BloodUnitForm({
  id,
  donation,
  onSubmit,
}: {
  id: string;
  donation?: Donation;
  onSubmit?: () => void;
}) {
  const form = useForm<BloodUnitSchema>({
    resolver: zodResolver(bloodUnitSchema),
    defaultValues: {
      donation_id: donation?.id ?? '',
      quantity: 0,
      current_location_type: OwningEntityType.BLOODBANK,
      current_bloodbank_id: donation?.current_bloodbank?.id ?? '',
      expiry_date: new Date().toISOString(),
      component_type: '',
    },
  });

  const router = useRouter();
  const user = useAppSelector((state) => state.auth.user);

  const { data: unit } = useBloodUnitReadQuery(id ?? '', {
    skip: id === '+' || !id || !user,
  });

  const { data: donationData } = useDonationReadQuery(unit?.donation_id ?? '', {
    skip: !!donation || !user || !unit?.donation_id,
  });

  const [createUnit, { isLoading: isCreating }] = useCreateBloodUnitMutation();
  const [updateUnit, { isLoading: isUpdating }] = useUpdateBloodUnitMutation();

  const handleSubmit = async (data: any) => {
    const mode = id === '+' ? 'create' : 'update';

    try {
      if (mode === 'update') {
        await updateUnit(data);
        notifications.show({
          message: 'Unit updated successfully',
          color: 'green',
        });
      } else {
        await createUnit(data);
        notifications.show({
          message: 'Unit created successfully',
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
    if (unit) {
      form.reset({
        ...unit,
        expiry_date: new Date(unit.expiry_date).toISOString(),
      });
    }
  }, [user, form, unit, donationData]);

  const donationVolume = donation?.quantity ?? donationData?.quantity ?? 0;
  const componentType = form.watch('component_type') as ComponentType;
  const expectedRange = componentType
    ? getExpectedComponentVolumeRange(donationVolume, componentType)
    : null;
  const quantity = form.watch('quantity') ?? 0;
  const passedOrLoadedDonation = donation || donationData;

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
              name="component_type"
              control={form.control}
              render={({ field: { name, value, onChange } }) => (
                <Select
                  name={name}
                  placeholder="Component Type"
                  label="Component Type"
                  value={value}
                  withAsterisk
                  onChange={onChange}
                  data={ComponentTypes}
                  error={form?.formState?.errors?.component_type?.message}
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
              name="quantity"
              control={form.control}
              render={({ field }) => (
                <NumberInput
                  label="Quantity"
                  placeholder="Enter the quantity"
                  min={0}
                  suffix=" ml"
                  error={form.formState.errors.quantity?.message}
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
              name="expiry_date"
              control={form.control}
              render={({ field }) => (
                <DatePickerInput
                  label="Expiry Date"
                  withAsterisk
                  placeholder="Select expiry date"
                  value={field.value ? new Date(field.value) : null}
                  onChange={(date) => {
                    field.onChange(date?.toISOString());
                  }}
                  error={form.formState.errors.expiry_date?.message}
                />
              )}
            />
          </Grid.Col>

          <Grid.Col
            span={{
              base: 12,
            }}
          >
            <div className="flex flex-col gap-8 text-sm text-gray-600">
              <p>
                {expectedRange
                  ? `Normal range for ${componentType}: ${expectedRange.min} - ${expectedRange.max} ml`
                  : undefined}
              </p>
              {passedOrLoadedDonation?.quantity &&
                quantity > passedOrLoadedDonation?.quantity && (
                  <p className="border-amber-100 bg-amber-50 p-3 rounded-lg">
                    Warning: The total quantity of units derived from this
                    donation exceeds the donation&apos;s original volume. Please
                    review the quantities.
                  </p>
                )}
            </div>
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
                {id === '+' ? 'Create' : 'Update'} Blood Unit
              </Button>
            </Flex>
          </Grid.Col>
        </Grid>
      </form>
    </div>
  );
}
