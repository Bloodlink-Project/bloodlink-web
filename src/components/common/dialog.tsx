import { Button, Flex, Modal, Text } from '@mantine/core';
import React from 'react';

interface ConfirmDialogProps {
  opened: boolean;
  close: () => void;
  confirm: () => void;
  description: string;
  confirmText?: string;
  isActionLoading?: boolean;
}

export function ConfirmDialog({
  opened,
  confirm,
  close,
  description,
  confirmText,
  isActionLoading,
}: ConfirmDialogProps) {
  return (
    <Modal
      opened={opened}
      withCloseButton
      onClose={close}
      size="lg"
      radius="md"
      title={'Confirm Action'}
      centered
    >
      <Text>{description}</Text>

      <Flex justify="end">
        <Button onClick={confirm} mt={8} loading={isActionLoading}>
          {confirmText ?? 'Continue'}
        </Button>
      </Flex>
    </Modal>
  );
}
