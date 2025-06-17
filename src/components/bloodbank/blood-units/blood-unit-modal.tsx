import { Modal } from '@mantine/core';
import React from 'react';
import { Donation } from '@/lib/schemas/donation/donation.schema';
import BloodUnitForm from './blood-unit-form';

interface DonationBloodUnitModalProps {
  opened: boolean;
  close: () => void;
  donation: Donation;
}

export default function DonationBloodUnitModal({
  opened,
  close,
  donation,
}: DonationBloodUnitModalProps) {
  return (
    <Modal
      title="Add Blood Unit"
      opened={opened}
      onClose={close}
      centered
      size="lg"
      withCloseButton
    >
      <BloodUnitForm id={'+'} donation={donation} onSubmit={close} />
    </Modal>
  );
}
