import React from 'react';
import { ConfirmDialog } from '@/components/common/dialog';
import { Button, Flex } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { useDeliveryConfirmationMutation } from '@/lib/api/blood-unit/blood-unit-movement.api';
import { notifications } from '@mantine/notifications';

interface CarrierDeliveryConfirmationModalProps {
  trackingId: string;
}

export default function CarrierDeliveryConfirmationModal({
  trackingId,
}: CarrierDeliveryConfirmationModalProps) {
  const [open, { toggle, close }] = useDisclosure(false);

  const [markAsDelivered, { isLoading }] = useDeliveryConfirmationMutation();

  return (
    <>
      <Flex justify={'space-between'} align="center" mt="lg">
        <Button onClick={toggle}>Confirm Delivery</Button>
      </Flex>

      <ConfirmDialog
        opened={open}
        confirm={async () => {
          try {
            await markAsDelivered({ trackingId }).unwrap();
            notifications.show({
              message: 'Package delivered',
              color: 'green',
            });
          } catch (error) {
            console.error('Error marked as delivered:', error);
            notifications.show({
              message: 'Failed to mark package as delivered',
              color: 'red',
            });
          } finally {
            close();
          }
        }}
        close={close}
        description={`Are you sure you want to mark this batch as delivered?`}
        confirmText="Confirm Delivery"
        isActionLoading={isLoading}
      />
    </>
  );
}
