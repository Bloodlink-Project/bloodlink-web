import { Modal } from '@mantine/core';
import React from 'react';
import { Donation } from '@/lib/schemas/donation/donation.schema';
import TestForm from './test-form';

interface DonationTestModalProps {
  opened: boolean;
  close: () => void;
  donation: Donation;
}

export default function DonationTestModal({
  opened,
  close,
  donation,
}: DonationTestModalProps) {
  return (
    <Modal
      title="Add Test Result"
      opened={opened}
      onClose={close}
      centered
      size="lg"
      withCloseButton
    >
      <TestForm id={'+'} donation={donation} onSubmit={close} />
    </Modal>
  );
}
