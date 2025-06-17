import type { Donation } from '@/lib/schemas/donation/donation.schema';
import { getFormattedDate } from '@/shared/date';
import {
  Title,
  Group,
  Text,
  Badge,
  Paper,
  Timeline,
  useMantineTheme,
  Flex,
  Button,
  Accordion,
  Loader,
} from '@mantine/core';
import {
  IconCircleCheck,
  IconTruck,
  IconPackage,
  IconX,
} from '@tabler/icons-react';
import { getLocationName, getStatusColor } from './utils';
import { MovementStatus } from '@/lib/schemas/common/types';
import TransferLog from './transfer-log';
import DonationMovementModal from './modals/donation-movement-modal';
import { useDisclosure } from '@mantine/hooks';
import { useDonationMovementListQuery } from '@/lib/api/donation/donation-movement.api';
import { useAppSelector } from '@/lib/hooks';

export default function DonationMovementTracker({
  donation,
}: {
  donation: Donation;
}) {
  const theme = useMantineTheme();
  const [
    transferModalOpen,
    { toggle: toggleTransferModal, close: closeTransferModal },
  ] = useDisclosure(false);

  const user = useAppSelector((state) => state.auth.user);
  const { data: donationMovements, isLoading } = useDonationMovementListQuery(
    {
      donation_id__eq: donation.id,
    },
    {
      skip:
        Boolean(!donation?.id) ||
        Boolean(!donation?.movements?.length) ||
        !user,
    }
  );

  if (!donationMovements?.items?.length) {
    return (
      <Paper p="lg" radius="md" withBorder>
        <Flex justify={'space-between'} align="center" mb="md">
          <Title order={3} mb="md">
            Transfer Log
          </Title>
          <Button onClick={toggleTransferModal}>Add Transfer Log</Button>
          <DonationMovementModal
            opened={transferModalOpen}
            close={closeTransferModal}
            donation={donation}
          />
        </Flex>
        {isLoading ? (
          <Loader />
        ) : (
          <Text c="dimmed">No recorded movement events for this donation.</Text>
        )}
      </Paper>
    );
  }

  // Sort movements by created_at date if available
  const sortedMovements = [...donationMovements?.items].sort((a, b) => {
    const dateA = a.created_at ? new Date(a.created_at).getTime() : 0;
    const dateB = b.created_at ? new Date(b.created_at).getTime() : 0;
    return dateB - dateA; // Most recent first
  });

  const latestMovement = sortedMovements[0];
  const latestStatus = latestMovement.status;

  return (
    <Paper p="lg" radius="md" withBorder shadow="sm">
      <Flex justify={'space-between'} align="center" mb="md">
        <Title order={3} mb="md">
          Transfer Log
        </Title>
        {(latestStatus === MovementStatus.COMPLETED ||
          latestStatus === MovementStatus.CANCELLED) && (
          <Button onClick={toggleTransferModal}>Add Transfer Log</Button>
        )}
        <DonationMovementModal
          opened={transferModalOpen}
          close={closeTransferModal}
          donation={donation}
        />
      </Flex>

      {/* Movement History Timeline */}
      <Timeline bulletSize={24} lineWidth={2}>
        {sortedMovements.map((movement, index) => (
          <Timeline.Item
            key={movement.tracking_id || index}
            bullet={
              movement.status === MovementStatus.COMPLETED ? (
                <IconCircleCheck size={16} />
              ) : movement.status === MovementStatus.CANCELLED ||
                movement.status === MovementStatus.REJECTED ? (
                <IconX size={16} />
              ) : movement.status === MovementStatus.IN_TRANSIT ? (
                <IconTruck size={16} />
              ) : (
                <IconPackage size={16} />
              )
            }
            title={
              <Group>
                <Text size="sm" fw={600}>
                  {getLocationName(movement, true)} →{' '}
                  {getLocationName(movement, false)}
                </Text>
                <Badge size="sm" color={getStatusColor(movement.status)}>
                  {movement.status.toUpperCase()}
                </Badge>
              </Group>
            }
          >
            <Accordion
              variant="filled"
              styles={{
                item: {
                  padding: 0,
                  marginTop: theme.spacing.xs,
                },
              }}
            >
              <Accordion.Item value="details">
                <Accordion.Control>
                  <Text size="xs" mt={4}>
                    Tracking ID: {movement.tracking_id}
                  </Text>
                  <Text size="xs" c="dimmed" mt={4}>
                    {getFormattedDate(movement.created_at)}
                  </Text>
                </Accordion.Control>
                <Accordion.Panel>
                  <TransferLog movement={movement} />
                </Accordion.Panel>
              </Accordion.Item>
            </Accordion>
          </Timeline.Item>
        ))}
      </Timeline>
    </Paper>
  );
}
