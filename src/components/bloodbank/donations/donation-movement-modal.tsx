import { Modal } from '@mantine/core';
import React from 'react';
import DonationMovementForm from './donation-movement-form';

interface DonationMovementModalProps {
  opened: boolean;
  close: () => void;
  donationId: string;
}

export default function DonationMovementModal({
  opened,
  close,
  donationId,
}: DonationMovementModalProps) {
  return (
    <Modal
      title="Add Transfer Log"
      opened={opened}
      onClose={close}
      centered
      size="lg"
      withCloseButton
    >
      <DonationMovementForm id={donationId} />
    </Modal>
  );
}
