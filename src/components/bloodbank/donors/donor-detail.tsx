import DetailHeader from '@/components/common/detail-header';
import { useDonorReadQuery } from '@/lib/api/donor/donor.api';
import { useAppSelector } from '@/lib/hooks';
import { getFormattedDate } from '@/shared/date';
import {
  ActionIcon,
  Button,
  Card,
  Flex,
  Group,
  Stack,
  Text,
} from '@mantine/core';
import { useRouter } from '@/i18n/navigations';
import React from 'react';
import { IconEdit } from '@tabler/icons-react';

interface DonorDetailProps {
  id: string;
}

export default function DonorDetailComponent({ id }: DonorDetailProps) {
  const user = useAppSelector((state) => state.auth.user);
  const router = useRouter();

  const { data: donor } = useDonorReadQuery(id, {
    skip: !user || !id,
  });

  const config = {
    title: 'Donor Details',
    subTitle: 'View donor information',
    showBack: true,
    backUrl: '/bloodbank/donors',
  };

  const handleEdit = () => {
    router.push(`/bloodbank/donors/${id}`);
  };

  return (
    <Stack>
      <DetailHeader config={config} />

      <Card shadow="sm" radius="sm" p="lg">
        <Stack>
          <Group justify="flex-end">
            <ActionIcon onClick={handleEdit} variant="outline">
              <IconEdit size={16} />
            </ActionIcon>
          </Group>

          <Stack gap="lg">
            <Group>
              <Text fw={500} size="sm" c="dimmed" style={{ width: '200px' }}>
                First Name
              </Text>
              <Text size="sm">{donor?.first_name}</Text>
            </Group>

            <Group>
              <Text fw={500} size="sm" c="dimmed" style={{ width: '200px' }}>
                Last Name
              </Text>
              <Text size="sm">{donor?.last_name}</Text>
            </Group>

            <Group>
              <Text fw={500} size="sm" c="dimmed" style={{ width: '200px' }}>
                Email
              </Text>
              <Text size="sm">{donor?.email}</Text>
            </Group>

            <Group>
              <Text fw={500} size="sm" c="dimmed" style={{ width: '200px' }}>
                Phone Number
              </Text>
              <Text size="sm">{donor?.phone_number || 'N/A'}</Text>
            </Group>

            <Group>
              <Text fw={500} size="sm" c="dimmed" style={{ width: '200px' }}>
                Blood Group
              </Text>
              <Text size="sm">{donor?.blood_group}</Text>
            </Group>

            <Group>
              <Text fw={500} size="sm" c="dimmed" style={{ width: '200px' }}>
                Last Donation Date
              </Text>
              <Text size="sm">
                {donor?.last_donation_date
                  ? getFormattedDate(donor.last_donation_date)
                  : 'Never'}
              </Text>
            </Group>

            <Group>
              <Text fw={500} size="sm" c="dimmed" style={{ width: '200px' }}>
                Eligibility Status
              </Text>
              <Text size="sm">
                {donor?.is_eligible == true
                  ? 'Eligible'
                  : donor?.is_eligible == false
                  ? 'Not Eligible'
                  : 'Not Determined'}
              </Text>
            </Group>

            <Group>
              <Text fw={500} size="sm" c="dimmed" style={{ width: '200px' }}>
                Registered At
              </Text>
              <Text size="sm">{getFormattedDate(donor?.created_at)}</Text>
            </Group>
          </Stack>
        </Stack>

        {donor?.is_eligible !== false && (
          <Flex mt="lg" justify={'flex-end'}>
            <Button
              color="red"
              onClick={() => {
                router.push('/bloodbank/donors');
              }}
            >
              New Donation
            </Button>
          </Flex>
        )}
      </Card>
    </Stack>
  );
}
