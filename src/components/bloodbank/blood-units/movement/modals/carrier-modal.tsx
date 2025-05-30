import React from 'react';
import { Button, Flex, Modal, Select, Text } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { useAssignCarrierMutation } from '@/lib/api/blood-unit/blood-unit-movement.api';
import { notifications } from '@mantine/notifications';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { IconEdit } from '@tabler/icons-react';
import { useBloodBankStaffListQuery } from '@/lib/api/bloodbank-staff/bloodbank-staff.api';
import { useAppSelector } from '@/lib/hooks';

interface CarrierModalProps {
  trackingId: string;
}

export const carrierUpdate = z.object({
  carrier_id: z.string().min(1, {
    message: 'Please select blood group',
  }),
});
export type CarrierUpdateSchema = z.infer<typeof carrierUpdate>;

export default function CarrierAssignmentModal({
  trackingId,
}: CarrierModalProps) {
  const user = useAppSelector((state) => state.auth.user);

  const [open, { toggle, close }] = useDisclosure(false);

  const [assignCarrier, { isLoading }] = useAssignCarrierMutation();

  const form = useForm<CarrierUpdateSchema>({
    resolver: zodResolver(carrierUpdate),
    defaultValues: {
      carrier_id: '',
    },
  });

  const { data: staff, isLoading: isStaffLoading } = useBloodBankStaffListQuery(
    undefined,
    {
      skip: !user,
    }
  );

  const handleSubmit = async (data: any) => {
    try {
      await assignCarrier({ trackingId, carrierId: data.carrier_id }).unwrap();
      notifications.show({
        message: 'Package assigned to carrier successfully',
        color: 'green',
      });
    } catch (error) {
      console.error('Assign carrier error:', error);
      notifications.show({
        message: 'Failed to assign package to carrier',
        color: 'red',
      });
    } finally {
      close();
    }
  };

  return (
    <>
      <Text
        size="sm"
        fw={500}
        className="flex gap-2 cursor-pointer"
        onClick={toggle}
      >
        <span>Carrier</span>
        <IconEdit size={16} />
      </Text>

      <Modal
        opened={open}
        withCloseButton
        onClose={close}
        size="lg"
        radius="md"
        title={'Assign Carrier'}
        centered
      >
        <form onSubmit={form.handleSubmit(handleSubmit)}>
          <Controller
            name="carrier_id"
            control={form.control}
            render={({ field }) => (
              <Select
                label="Carrier"
                disabled={isStaffLoading}
                data={
                  staff?.items.map((staff) => ({
                    value: staff.id,
                    label: `${staff.first_name} ${staff.last_name} (${staff.email})`,
                  })) ?? []
                }
                searchable
                placeholder="Select carrier"
                withAsterisk
                error={form.formState.errors.carrier_id?.message}
                {...field}
              />
            )}
          />
          <Flex justify="end" mt="md">
            <Button mt={8} loading={isLoading} type="submit">
              Continue
            </Button>
          </Flex>
        </form>
      </Modal>
    </>
  );
}
