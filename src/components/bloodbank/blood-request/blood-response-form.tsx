'use client';

import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import {
  Button,
  Card,
  NumberInput,
  Stack,
  Title,
  Text,
  Alert,
  Group,
  Badge,
  Flex,
} from '@mantine/core';
import { notifications } from '@mantine/notifications';
import {
  IconCheck,
  IconX,
  IconAlertCircle,
  IconTruck,
} from '@tabler/icons-react';
import { BloodRequest } from '@/lib/schemas/blood-request/blood-request.schema';
import { BloodUnit } from '@/lib/schemas/blood-units/blood-units.schema';
import { getPriorityColor } from '@/components/hospital/blood-request/utils';
import { BloodResponseSchema } from '@/lib/schemas/blood-request/blood-response.schema';
import {
  getTotalAvailableUnits,
  mergeBloodResponseItems,
  selectRequiredBloodUnits,
  validateQuantity,
} from './utils';
import { getBloodGroupColor } from '../blood-units/utils';
import {
  BloodRequestPriority,
  BloodRequestStatus,
  OwningEntityType,
} from '@/lib/schemas/common/types';
import { useApproveBloodRequestMutation } from '@/lib/api/blood-request/blood-request.api';
import { useCreateBloodUnitMovementMutation } from '@/lib/api/blood-unit/blood-unit-movement.api';
import { useAppSelector } from '@/lib/hooks';
import { useRouter } from '@/i18n/navigations';
import Link from 'next/link';

interface BloodResponseFormProps {
  bloodRequest: BloodRequest;
  availableBloodUnits: BloodUnit[];
  onSubmit: (data: BloodResponseSchema, action: 'approve' | 'reject') => void;
  isLoading?: boolean;
}

export default function BloodResponseForm({
  bloodRequest,
  availableBloodUnits,
  onSubmit,
  isLoading = false,
}: BloodResponseFormProps) {
  const [responseAction, setResponseAction] = useState<
    'approve' | 'reject' | null
  >(null);

  const user = useAppSelector((state) => state.auth.user);
  const router = useRouter();

  const {
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors },
    reset,
  } = useForm<BloodResponseSchema>({
    defaultValues: {
      request_id: bloodRequest.id,
      units: {},
    },
  });

  const [createBloodUnitMovement, { isLoading: isCreatingTracking }] =
    useCreateBloodUnitMovementMutation();
  const [approveRequest, { isLoading: isApproveLoading }] =
    useApproveBloodRequestMutation();

  const watchedUnits = watch('units');

  const handleApprove = () => {
    setResponseAction('approve');
    // Initialize units array based on blood request items
    const initialUnits =
      bloodRequest?.items?.reduce((acc, item) => {
        const key = `${item.blood_group}_${item.component_type}`;
        return { ...acc, [key]: 0 };
      }, {}) || {};

    setValue('units', initialUnits);
  };

  const handleReject = () => {
    setResponseAction('reject');
    onSubmit({ request_id: bloodRequest.id, units: {} }, 'reject');
  };

  const handleFormSubmit = async (data: any) => {
    // Validate all quantities before submitting
    let isValid = true;

    const total = Object.values(data.units as Record<string, number>).reduce(
      (sum, value) => sum + value,
      0
    );

    if (bloodRequest?.status !== BloodRequestStatus.PENDING) {
      notifications.show({
        message: 'This request is not pending and cannot be approved.',
        color: 'red',
      });
      // return;
    }

    if (total === 0) {
      notifications.show({
        message: 'Please allocate at least one unit of blood.',
        color: 'red',
      });
      isValid = false;
    }

    bloodRequest?.items?.forEach((item) => {
      const key = `${item.blood_group}_${item.component_type}`;
      const selectedQuantity = data.units[key] || 0;

      if (
        !validateQuantity(
          item.blood_group,
          item.component_type,
          selectedQuantity,
          availableBloodUnits
        )
      ) {
        notifications.show({
          message: `Insufficient stock for ${item.blood_group} ${item.component_type}`,
          color: 'red',
        });
        isValid = false;
      }
    });

    if (isValid) {
      const units: BloodUnit[] = selectRequiredBloodUnits(
        data.units,
        availableBloodUnits
      );

      const movement = await createBloodUnitMovement({
        from_bloodbank_id: user?.region?.id,
        to_hospital_id: bloodRequest.hospital?.id,
        blood_unit_id: units[0]?.id,

        from_type: OwningEntityType.BLOODBANK,
        to_type: OwningEntityType.HOSPITAL,

        requested_by_id: user?.id,
      }).unwrap();

      const trackingId = movement.tracking_id;

      await Promise.all(
        units.slice(1, units.length).map((unit) => {
          createBloodUnitMovement({
            from_bloodbank_id: user?.region?.id,
            to_hospital_id: bloodRequest.hospital?.id,
            blood_unit_id: unit.id,
            from_type: OwningEntityType.BLOODBANK,
            to_type: OwningEntityType.HOSPITAL,
            requested_by_id: user?.id,
            tracking_id: trackingId,
          });
        })
      );

      await approveRequest({
        request_id: bloodRequest.id,
        units: units.map((item) => item.id),
        tracking_id: trackingId,
      }).unwrap();

      router.push('/bloodbank/blood-requests');

      onSubmit(data, 'approve');
    }
  };

  if (responseAction === null) {
    return (
      <Card shadow="sm" radius="sm" p="lg">
        <Stack gap="lg">
          <Title order={3}>Blood Request Response</Title>

          <Card withBorder p="md">
            <Stack gap="sm">
              <Group justify="space-between">
                <Text fw={500}>Request ID:</Text>
                <Text>{bloodRequest.id}</Text>
              </Group>
              <Group justify="space-between">
                <Text fw={500}>Hospital:</Text>
                <Text>{bloodRequest.hospital?.name}</Text>
              </Group>
              <Group justify="space-between">
                <Text fw={500}>Due Date:</Text>
                <Text>
                  {new Date(bloodRequest.due_date).toLocaleDateString()}
                </Text>
              </Group>
            </Stack>
          </Card>

          <div>
            <Text fw={500} mb="sm">
              Requested Items:
            </Text>
            <Stack gap="xs">
              {bloodRequest?.items?.map((item, index) => (
                <Card key={index} withBorder p="sm">
                  <Group justify="space-between">
                    <div>
                      <Text
                        size="sm"
                        fw={500}
                        c={getBloodGroupColor(item.blood_group)}
                      >
                        {item.blood_group}
                      </Text>
                      <Text size="sm" fw={500}>
                        {item.component_type}
                      </Text>
                      <Text size="xs" c="dimmed">
                        Quantity: {item.quantity} units | Priority:{' '}
                        {item.priority}
                      </Text>
                    </div>
                    <Badge
                      color={
                        getTotalAvailableUnits(
                          item.blood_group,
                          item.component_type,
                          availableBloodUnits
                        ) >= item.quantity
                          ? 'green'
                          : 'red'
                      }
                      variant="light"
                    >
                      Available:{' '}
                      {getTotalAvailableUnits(
                        item.blood_group,
                        item.component_type,
                        availableBloodUnits
                      )}{' '}
                      units
                    </Badge>
                  </Group>
                </Card>
              ))}
            </Stack>
          </div>

          {bloodRequest?.status === BloodRequestStatus.PENDING && (
            <Group justify="end" gap="lg">
              <Button
                leftSection={<IconCheck size={16} />}
                color="green"
                onClick={handleApprove}
                disabled={isLoading}
              >
                Approve Request
              </Button>
              <Button
                leftSection={<IconX size={16} />}
                color="red"
                variant="outline"
                onClick={handleReject}
                disabled={isLoading}
              >
                Reject Request
              </Button>
            </Group>
          )}

          {bloodRequest?.status === BloodRequestStatus.APPROVED &&
            bloodRequest?.response &&
            bloodRequest?.response?.length > 0 && (
              <Link
                href={`/bloodbank/tracking/blood-units/detail/${bloodRequest?.response?.[0]?.tracking_id}`}
              >
                <Button
                  leftSection={<IconTruck size={16} />}
                  onClick={handleApprove}
                  disabled={isLoading}
                >
                  Track
                </Button>
              </Link>
            )}
        </Stack>
      </Card>
    );
  }

  if (responseAction === 'approve') {
    return (
      <Card shadow="sm" radius="sm" p="lg">
        <form onSubmit={handleSubmit(handleFormSubmit)}>
          <Stack gap="lg">
            <Title order={3}>Approve Blood Request</Title>

            <Alert icon={<IconAlertCircle size={16} />} color="blue">
              Select the quantity of blood units to allocate for each requested
              item.
            </Alert>

            <div>
              <Text fw={500} mb="md">
                Allocate Blood Units:
              </Text>
              <Stack gap="md">
                {mergeBloodResponseItems(bloodRequest?.items ?? [])?.map(
                  (item, index) => {
                    const availableUnits = getTotalAvailableUnits(
                      item.blood_group,
                      item.component_type,
                      availableBloodUnits
                    );
                    const currentQuantity =
                      watchedUnits[
                        `${item.blood_group}_${item.component_type}`
                      ] || 0;
                    const isValidQuantity = validateQuantity(
                      item.blood_group,
                      item.component_type,
                      currentQuantity,
                      availableBloodUnits
                    );

                    return (
                      <Card key={index} withBorder p="md">
                        <Stack gap="sm">
                          <Group justify="space-between">
                            <div>
                              <Text
                                fw={500}
                                c={getBloodGroupColor(item.blood_group)}
                              >
                                {item.blood_group}
                              </Text>
                              <Text fw={500}>{item.component_type}</Text>
                              <Text size="sm" c="dimmed">
                                Requested: {item.quantity} units | Available:{' '}
                                {availableUnits} units
                              </Text>
                            </div>
                            <Flex>
                              {Object.entries(item.priorities).map(
                                ([priority, count]) => (
                                  <Badge
                                    key={`${item.id}_${count}_${priority}`}
                                    color={getPriorityColor(
                                      priority as BloodRequestPriority
                                    )}
                                  >
                                    {priority} ({count})
                                  </Badge>
                                )
                              )}
                            </Flex>
                          </Group>

                          <Controller
                            name={`units.${item.blood_group}_${item.component_type}`}
                            control={control}
                            render={({ field: { value, onChange } }) => (
                              <>
                                <NumberInput
                                  label={`Allocate Quantity (units)`}
                                  placeholder="Enter number of units"
                                  value={value}
                                  onChange={(val) => {
                                    onChange(val);
                                  }}
                                  min={0}
                                  max={availableUnits}
                                  suffix=" units"
                                  error={errors.units?.[index]?.message}
                                  rightSection={
                                    <Text
                                      size="xs"
                                      c={isValidQuantity ? 'green' : 'red'}
                                    >
                                      {isValidQuantity ? '✓' : '✗'}
                                    </Text>
                                  }
                                />
                              </>
                            )}
                          />
                        </Stack>
                      </Card>
                    );
                  }
                )}
              </Stack>
            </div>

            <Group justify="space-between">
              <Button
                variant="outline"
                onClick={() => {
                  setResponseAction(null);
                  reset();
                }}
                disabled={isLoading}
              >
                Back
              </Button>
              <Button
                type="submit"
                loading={isLoading || isCreatingTracking || isApproveLoading}
                disabled={isLoading || isCreatingTracking || isApproveLoading}
                leftSection={<IconCheck size={16} />}
              >
                Confirm Approval
              </Button>
            </Group>
          </Stack>
        </form>
      </Card>
    );
  }

  return null;
}
