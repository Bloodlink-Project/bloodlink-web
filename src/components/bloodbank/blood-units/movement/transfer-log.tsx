import { getFormattedDate } from '@/shared/date';
import {
  Stepper,
  Group,
  Text,
  ThemeIcon,
  Box,
  Flex,
  useMantineTheme,
  Stack,
  Alert,
} from '@mantine/core';
import {
  IconCircleCheck,
  IconTruck,
  IconPackage,
  IconClipboardCheck,
  IconBuilding,
  IconBuildingHospital,
  IconX,
  IconAlertTriangle,
} from '@tabler/icons-react';
import { getLocationName, getStatusStep } from './utils';
import { MovementStatus, OwningEntityType } from '@/lib/schemas/common/types';
import DonationReadyForPickupDialog from './modals/ready-for-pickup';
import { useAppSelector } from '@/lib/hooks';
import CarrierAssignmentModal from './modals/carrier-modal';
import CarrierPickupConfirmationModal from './modals/pickup-confirmation-modal';
import CarrierDeliveryConfirmationModal from './modals/delivery-confirmation-modal';
import DestinationConfirmationModal from './modals/receiver-confirmation-modal';
import CancelBloodUnitMovementModal from './modals/cancel-movement-modal';
import { BloodUnitMovement } from '@/lib/schemas/blood-units/blood-unit-movement.schema';

interface TransferLogProps {
  movement: BloodUnitMovement;
}

export default function TransferLog({ movement }: TransferLogProps) {
  const user = useAppSelector((state) => state.auth.user);
  const theme = useMantineTheme();

  const currentStep = getStatusStep(movement.status);
  return (
    <>
      <Box mb="xl">
        <Flex
          justify={'start'}
          align={'start'}
          direction={{ base: 'column', md: 'row-reverse' }}
          gap="lg"
          mt="lg"
        >
          <Stack gap={'lg'} className="w-full lg:w-3/5">
            <Flex mb="xs" justify={'space-between'} align="center">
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
                  <IconTruck size={20} />
                </ThemeIcon>
                <div>
                  <CarrierAssignmentModal trackingId={movement.tracking_id} />
                  {movement.carrier ? (
                    <Text>{movement.carrier.first_name}</Text>
                  ) : (
                    <Text size="xs" c="dimmed">
                      Carrier not assigned
                    </Text>
                  )}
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

            {/* Sender Confirmation */}
            {currentStep === 0 &&
              (movement.requested_by_id === user?.id ||
                movement.from_bloodbank_id === user?.region?.id) && (
                <DonationReadyForPickupDialog
                  trackingId={movement.tracking_id}
                />
              )}

            {currentStep > 0 &&
              movement.requested_by_id === user?.id &&
              movement.status !== MovementStatus.COMPLETED &&
              movement.status !== MovementStatus.CANCELLED && (
                <CancelBloodUnitMovementModal
                  trackingId={movement.tracking_id}
                />
              )}

            {/* Carrier Not Assigned */}
            {currentStep <= 2 && !movement.carrier_id && (
              <Alert
                icon={<IconAlertTriangle size={16} />}
                color="yellow"
                variant="light"
                style={{ width: 'fit-content', maxWidth: '300px' }}
              >
                Carrier not assigned
              </Alert>
            )}

            {/* Carrier Pickup Confirmation */}
            {currentStep === 2 && movement.carrier_id === user?.id && (
              <CarrierPickupConfirmationModal
                trackingId={movement.tracking_id}
              />
            )}

            {/* Carrier Delivery Confirmation */}
            {currentStep === 3 && movement.carrier_id === user?.id && (
              <CarrierDeliveryConfirmationModal
                trackingId={movement.tracking_id}
              />
            )}

            {/* Receiver Confirmation */}
            {currentStep === 5 &&
              movement.to_hospital_id === user?.hospital?.id &&
              user?.id !== movement.carrier_id && (
                <DestinationConfirmationModal
                  trackingId={movement.tracking_id}
                />
              )}
          </Stack>

          <Stepper
            className="w-full lg:w-2/5"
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
                movement.requested_by
                  ? `${movement.requested_by.first_name} ${movement.requested_by?.last_name}`
                  : 'Unknown'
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
                      movement.sender_confirmed_by
                        ? `${movement.sender_confirmed_by.first_name} ${movement.sender_confirmed_by?.last_name}`
                        : 'Unknown'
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
                The donation is packaged and ready to be picked up by the
                carrier
              </Text>
            </Stepper.Step>

            <Stepper.Step
              label="In Transit"
              description={
                movement.carrier_confirmed_pickup
                  ? `Picked up by ${
                      movement?.carrier
                        ? `${movement?.carrier?.first_name} ${movement?.carrier?.last_name}`
                        : movement.carrier_id
                    }`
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
                  ? `Delivered by ${
                      movement?.carrier
                        ? `${movement?.carrier?.first_name} ${movement?.carrier?.last_name}`
                        : movement.carrier_id
                    }`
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
                      movement.receiver_hospital_confirmed_by
                        ? `${movement.receiver_hospital_confirmed_by?.first_name} ${movement.receiver_hospital_confirmed_by?.last_name}`
                        : movement.receiver_confirmed_by_id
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
                    ` • Completed at ${getFormattedDate(
                      movement.completed_at
                    )}`}
                </Text>
              ) : (
                <Text size="sm" c="dimmed">
                  The receiver needs to confirm receipt
                </Text>
              )}
            </Stepper.Step>
          </Stepper>
        </Flex>
      </Box>

      {/* Stepper for current movement */}
      {currentStep >= 0 ? (
        <></>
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
