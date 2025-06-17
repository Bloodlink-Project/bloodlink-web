import React from 'react';
import { ConfirmDialog } from '@/components/common/dialog';
import { Button, Flex } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { usePickupConfirmationMutation } from '@/lib/api/blood-unit/blood-unit-movement.api';
import { notifications } from '@mantine/notifications';

interface CarrierPickupConfirmationModalProps {
  trackingId: string;
}

export default function CarrierPickupConfirmationModal({
  trackingId,
}: CarrierPickupConfirmationModalProps) {
  const [open, { toggle, close }] = useDisclosure(false);

  const [markAsPickedUp, { isLoading }] = usePickupConfirmationMutation();

  return (
    <>
      <Flex justify={'space-between'} align="center" mt="lg">
        <Button onClick={toggle}>Confirm Pickup</Button>
      </Flex>

      <ConfirmDialog
        opened={open}
        confirm={async () => {
          try {
            await markAsPickedUp({ trackingId }).unwrap();
            notifications.show({
              message: 'Package picked up',
              color: 'green',
            });
          } catch (error) {
            console.error('Error marked as picked up:', error);
            notifications.show({
              message: 'Failed to mark package as picked up',
              color: 'red',
            });
          } finally {
            close();
          }
        }}
        close={close}
        description={`Are you sure you want to mark this batch as picked up?`}
        confirmText="Confirm Pickup"
        isActionLoading={isLoading}
      />
    </>
  );
}
