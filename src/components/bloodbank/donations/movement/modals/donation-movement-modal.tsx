import { Modal } from '@mantine/core';
import React from 'react';
import { Donation } from '@/lib/schemas/donation/donation.schema';
import DonationMovementForm from '../donation-movement-form';

interface DonationMovementModalProps {
  opened: boolean;
  close: () => void;
  donation: Donation;
}

export default function DonationMovementModal({
  opened,
  close,
  donation,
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
      <DonationMovementForm id={'+'} donation={donation} onSubmit={close} />
    </Modal>
  );
}
