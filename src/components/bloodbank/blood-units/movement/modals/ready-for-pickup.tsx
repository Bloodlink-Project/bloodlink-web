import React from 'react';
import { ConfirmDialog } from '@/components/common/dialog';
import { Button, Flex } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { useSenderConfirmationMutation } from '@/lib/api/blood-unit/blood-unit-movement.api';
import { notifications } from '@mantine/notifications';

interface DonationReadyForPickupModalProps {
  trackingId: string;
}

export default function DonationReadyForPickupModal({
  trackingId,
}: DonationReadyForPickupModalProps) {
  const [open, { toggle, close }] = useDisclosure(false);

  const [markAsReadyForPickup, { isLoading }] = useSenderConfirmationMutation();

  return (
    <>
      <Flex justify={'space-between'} align="center" mt="lg">
        <Button onClick={toggle}>Mark as Ready for Pickup</Button>
      </Flex>

      <ConfirmDialog
        opened={open}
        confirm={async () => {
          try {
            await markAsReadyForPickup({ trackingId }).unwrap();
            notifications.show({
              message: 'Package marked as ready for pickup',
              color: 'green',
            });
          } catch (error) {
            console.error('Error marking as ready for pickup:', error);
            notifications.show({
              message: 'Failed to mark package as ready for pickup',
              color: 'red',
            });
          } finally {
            close();
          }
        }}
        close={close}
        description={`Are you sure you want to mark this batch as ready for pickup?`}
        confirmText="Mark as Ready for Pickup"
        isActionLoading={isLoading}
      />
    </>
  );
}
