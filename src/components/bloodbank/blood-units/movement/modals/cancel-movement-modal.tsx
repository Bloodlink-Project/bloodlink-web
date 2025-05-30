import React from 'react';
import { ConfirmDialog } from '@/components/common/dialog';
import { Button, Flex } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { useCancelMovementMutation } from '@/lib/api/blood-unit/blood-unit-movement.api';
import { notifications } from '@mantine/notifications';

interface CancelDonationMovementModalProps {
  trackingId: string;
}

export default function CancelDonationMovementModal({
  trackingId,
}: CancelDonationMovementModalProps) {
  const [open, { toggle, close }] = useDisclosure(false);

  const [cancelMovement, { isLoading }] = useCancelMovementMutation();

  return (
    <>
      <Flex justify={'space-between'} align="center" mt="lg">
        <Button onClick={toggle}>Cancel</Button>
      </Flex>

      <ConfirmDialog
        opened={open}
        confirm={async () => {
          try {
            await cancelMovement({ trackingId }).unwrap();
            notifications.show({
              message: 'Package movement cancelled successfully',
              color: 'green',
            });
          } catch (error) {
            console.error('Error cancelling movement:', error);
            notifications.show({
              message: 'Failed to cancel movement',
              color: 'red',
            });
          } finally {
            close();
          }
        }}
        close={close}
        description={`Are you sure you want to cancel this batch transfer?`}
        confirmText="Cancel Transfer"
        isActionLoading={isLoading}
      />
    </>
  );
}
