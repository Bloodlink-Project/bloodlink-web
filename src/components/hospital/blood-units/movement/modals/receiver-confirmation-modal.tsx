import React from 'react';
import { ConfirmDialog } from '@/components/common/dialog';
import { Button, Flex } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { useReceiverConfirmationMutation } from '@/lib/api/blood-unit/blood-unit-movement.api';
import { notifications } from '@mantine/notifications';

interface DestinationConfirmationModalProps {
  trackingId: string;
}

export default function DestinationConfirmationModal({
  trackingId,
}: DestinationConfirmationModalProps) {
  const [open, { toggle, close }] = useDisclosure(false);

  const [confirmHandover, { isLoading }] = useReceiverConfirmationMutation();

  return (
    <>
      <Flex justify={'space-between'} align="center" mt="lg">
        <Button onClick={toggle}>Mark as Received</Button>
      </Flex>

      <ConfirmDialog
        opened={open}
        confirm={async () => {
          try {
            await confirmHandover({ trackingId }).unwrap();
            notifications.show({
              message: 'Package received successfully',
              color: 'green',
            });
          } catch (error) {
            console.error('Error marked as received:', error);
            notifications.show({
              message: 'Failed to mark package as received',
              color: 'red',
            });
          } finally {
            close();
          }
        }}
        close={close}
        description={`Are you sure you want to mark this batch as received?`}
        confirmText="Confirm Received"
        isActionLoading={isLoading}
      />
    </>
  );
}
