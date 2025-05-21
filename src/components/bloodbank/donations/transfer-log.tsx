import { getFormattedDate } from '@/shared/date';
import {
  Stepper,
  Group,
  Text,
  ThemeIcon,
  Box,
  Flex,
  useMantineTheme,
} from '@mantine/core';
import {
  IconCircleCheck,
  IconTruck,
  IconPackage,
  IconClipboardCheck,
  IconBuilding,
  IconBuildingHospital,
  IconX,
} from '@tabler/icons-react';
import { getLocationName, getStatusStep } from './utils';
import { MovementStatus, OwningEntityType } from '@/lib/schemas/common/types';
import { DonationMovement } from '@/lib/schemas/donation/donation-movement.schema';

interface TransferLogProps {
  movement: DonationMovement;
}

export default function TransferLog({ movement }: TransferLogProps) {
  const theme = useMantineTheme();

  const currentStep = getStatusStep(movement.status);

  return (
    <>
      <Box mb="xl">
        {/* <Group mb="md">
          <Badge size="lg" color={getStatusColor(movement.status)}>
            {movement.status.toUpperCase()}
          </Badge>
          <Text size="sm" c="dimmed">
            Tracking ID: {movement.tracking_id}
          </Text>
        </Group> */}

        <Flex
          mb="xs"
          justify={'space-between'}
          align="center"
          className="lg:w-2/3"
        >
          <Group>
            <ThemeIcon color="blue" variant="light" size="lg" radius="xl">
              <IconBuilding size={20} />
            </ThemeIcon>
            <div>
              <Text size="sm" fw={500}>
                From
              </Text>
              <Text>{getLocationName(movement, true)}</Text>
            </div>
          </Group>

          <Group>
            <ThemeIcon color="blue" variant="light" size="lg" radius="xl">
              <IconBuilding size={20} />
            </ThemeIcon>
            <div>
              <Text size="sm" fw={500}>
                Carrier
              </Text>
              <Text>{movement.carrier_name || movement.carrier_id}</Text>
            </div>
          </Group>

          <Group>
            <div style={{ textAlign: 'right' }}>
              <Text size="sm" fw={500}>
                To
              </Text>
              <Text>{getLocationName(movement, false)}</Text>
            </div>
            <ThemeIcon color="green" variant="light" size="lg" radius="xl">
              {movement.to_type === OwningEntityType.HOSPITAL ? (
                <IconBuildingHospital size={20} />
              ) : (
                <IconBuilding size={20} />
              )}
            </ThemeIcon>
          </Group>
        </Flex>
      </Box>

      {/* Stepper for current movement */}
      {currentStep >= 0 ? (
        <Stepper
          active={currentStep}
          orientation="vertical"
          size="sm"
          styles={{
            stepBody: {
              marginBottom: theme.spacing.lg,
            },
            step: {
              marginTop: 0,
            },
            stepLabel: {
              fontSize: theme.fontSizes.sm,
              fontWeight: 600,
            },
            stepDescription: {
              fontSize: theme.fontSizes.xs,
              marginTop: 4,
            },
          }}
        >
          <Stepper.Step
            label="Initiated"
            description={`Requested by ${
              movement.requested_by_name || movement.requested_by_id
            }`}
            icon={<IconPackage size={18} />}
            completedIcon={<IconCircleCheck size={18} />}
          >
            <Text size="sm" c="dimmed">
              Movement request created on{' '}
              {getFormattedDate(movement.created_at)}
            </Text>
          </Stepper.Step>

          <Stepper.Step
            label="Sender Confirmation"
            description={
              movement.sender_confirmed
                ? `Confirmed by ${
                    movement.sender_confirmed_by_name ||
                    movement.sender_confirmed_by_id
                  }`
                : 'Awaiting sender confirmation'
            }
            icon={<IconClipboardCheck size={18} />}
            completedIcon={<IconCircleCheck size={18} />}
          >
            {movement.sender_confirmed ? (
              <Text size="sm" c="dimmed">
                Confirmed at {getFormattedDate(movement.sender_confirmed_at)}
              </Text>
            ) : (
              <Text size="sm" c="dimmed">
                The sender needs to confirm the donation is ready for pickup
              </Text>
            )}
          </Stepper.Step>

          <Stepper.Step
            label="Ready for Pickup"
            description="Package prepared and ready for carrier"
            icon={<IconPackage size={18} />}
            completedIcon={<IconCircleCheck size={18} />}
          >
            <Text size="sm" c="dimmed">
              The donation is packaged and ready to be picked up by the carrier
            </Text>
          </Stepper.Step>

          <Stepper.Step
            label="In Transit"
            description={
              movement.carrier_confirmed_pickup
                ? `Picked up by ${movement.carrier_name || movement.carrier_id}`
                : 'Awaiting pickup confirmation'
            }
            icon={<IconTruck size={18} />}
            completedIcon={<IconCircleCheck size={18} />}
          >
            {movement.carrier_confirmed_pickup ? (
              <Text size="sm" c="dimmed">
                Picked up at{' '}
                {getFormattedDate(movement.carrier_confirmed_pickup_at)}
              </Text>
            ) : (
              <Text size="sm" c="dimmed">
                The carrier needs to confirm pickup
              </Text>
            )}
          </Stepper.Step>

          <Stepper.Step
            label="Arrived at Destination"
            description={
              movement.carrier_confirmed_delivery
                ? `Delivered by ${movement.carrier_name || movement.carrier_id}`
                : 'Awaiting delivery confirmation'
            }
            icon={<IconPackage size={18} />}
            completedIcon={<IconCircleCheck size={18} />}
          >
            {movement.carrier_confirmed_delivery ? (
              <Text size="sm" c="dimmed">
                Delivered at{' '}
                {getFormattedDate(movement.carrier_confirmed_delivery_at)}
              </Text>
            ) : (
              <Text size="sm" c="dimmed">
                The carrier needs to confirm delivery
              </Text>
            )}
          </Stepper.Step>

          <Stepper.Step
            label="Completed"
            description={
              movement.receiver_confirmed
                ? `Received by ${
                    movement.receiver_confirmed_by_name ||
                    movement.receiver_confirmed_by_id
                  }`
                : 'Awaiting receiver confirmation'
            }
            icon={<IconCircleCheck size={18} />}
            completedIcon={<IconCircleCheck size={18} />}
          >
            {movement.receiver_confirmed ? (
              <Text size="sm" c="dimmed">
                Received at {getFormattedDate(movement.receiver_confirmed_at)}
                {movement.completed_at &&
                  ` • Completed at ${getFormattedDate(movement.completed_at)}`}
              </Text>
            ) : (
              <Text size="sm" c="dimmed">
                The receiver needs to confirm receipt
              </Text>
            )}
          </Stepper.Step>
        </Stepper>
      ) : (
        <Box
          py="md"
          px="lg"
          bg={theme.colors.red[0]}
          style={{ borderRadius: theme.radius.md }}
        >
          <Group>
            <ThemeIcon color="red" variant="light" size="lg" radius="xl">
              <IconX size={20} />
            </ThemeIcon>
            <div>
              <Text fw={600}>
                Movement{' '}
                {movement.status === MovementStatus.CANCELLED
                  ? 'Cancelled'
                  : 'Rejected'}
              </Text>
              {movement.notes && <Text size="sm">{movement.notes}</Text>}
            </div>
          </Group>
        </Box>
      )}
    </>
  );
}
