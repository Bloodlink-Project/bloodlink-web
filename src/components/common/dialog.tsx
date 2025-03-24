import { Button, Flex, Modal, Text } from '@mantine/core';
import React from 'react';

interface ConfirmDialogProps {
  opened: boolean;
  confirm: () => void;
  description: string;
  confirmText?: string;
}

export function ConfirmDialog({
  opened,
  confirm,
  description,
  confirmText,
}: ConfirmDialogProps) {
  return (
    <Modal
      opened={opened}
      withCloseButton
      onClose={confirm}
      size="lg"
      radius="md"
      title={'Confirm Action'}
      centered
    >
      <Text>{description}</Text>

      <Flex justify="end">
        <Button onClick={confirm} mt={8}>
          {confirmText ?? 'Continue'}
        </Button>
      </Flex>
    </Modal>
  );
}
