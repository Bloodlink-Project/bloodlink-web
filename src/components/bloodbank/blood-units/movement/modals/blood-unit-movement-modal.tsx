import { Modal } from '@mantine/core';
import React from 'react';
import { BloodUnit } from '@/lib/schemas/blood-units/blood-units.schema';
import BloodUnitMovementForm from '../blood-unit-movement-form';

interface BloodUnitMovementModalProps {
  opened: boolean;
  close: () => void;
  bloodUnit: BloodUnit;
}

export default function BloodUnitMovementModal({
  opened,
  close,
  bloodUnit,
}: BloodUnitMovementModalProps) {
  return (
    <Modal
      title="Add Transfer Log"
      opened={opened}
      onClose={close}
      centered
      size="lg"
      withCloseButton
    >
      <BloodUnitMovementForm id={'+'} bloodUnit={bloodUnit} onSubmit={close} />
    </Modal>
  );
}
