'use client';

import {
  Card,
  Grid,
  Text,
  Badge,
  Group,
  Stack,
  ActionIcon,
  Tooltip,
  Flex,
  Alert,
} from '@mantine/core';
import {
  IconEdit,
  IconPrinter,
  //   IconDownload,
  IconCalendar,
  IconUser,
  IconBuilding,
  IconDroplet,
  IconNotes,
  IconInfoCircle,
} from '@tabler/icons-react';
import { useTransfusionReadQuery } from '@/lib/api/transfusion/transfusion.api';
import { useAppSelector } from '@/lib/hooks';
import DetailHeader from '@/components/common/detail-header';
import { getFormattedDate } from '@/shared/date';
import { BloodUnitStatus } from '@/lib/schemas/common/types';
import { useRouter } from '@/i18n/navigations';
// import { notifications } from '@mantine/notifications';

interface TransfusionDetailProps {
  id: string;
}

export default function TransfusionDetail({ id }: TransfusionDetailProps) {
  const user = useAppSelector((state) => state.auth.user);
  const router = useRouter();

  const {
    data: transfusion,
    isLoading,
    error,
  } = useTransfusionReadQuery(id, {
    skip: !user || !id,
  });

  const config = {
    title: 'Transfusion Details',
    subTitle: `View transfusion record #${transfusion?.id?.slice(-8) || ''}`,
    showBack: true,
    backUrl: '/hospital/transfusions',
  };

  const handleEdit = () => {
    router.push(`/hospital/transfusions/${id}`);
  };

  const handlePrint = () => {
    window.print();
    // notifications.show({
    //   message: 'Print dialog opened',
    //   color: 'blue',
    // });
  };

  //   const handleDownload = () => {
  //     // Simulate PDF download
  //     notifications.show({
  //       message: 'Transfusion record downloaded',
  //       color: 'green',
  //     });
  //   };

  if (isLoading) {
    return (
      <Stack>
        <DetailHeader config={config} />
        <Card shadow="sm" radius="sm" p="lg">
          <Text>Loading transfusion details...</Text>
        </Card>
      </Stack>
    );
  }

  if (error || !transfusion) {
    return (
      <Stack>
        <DetailHeader config={config} />
        <Alert icon={<IconInfoCircle size="1rem" />} title="Error" color="red">
          Failed to load transfusion details. Please try again.
        </Alert>
      </Stack>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'completed':
        return 'green';
      case 'pending':
        return 'yellow';
      case 'cancelled':
        return 'red';
      default:
        return 'blue';
    }
  };

  return (
    <Stack>
      <DetailHeader config={config} />

      {/* Action Buttons */}
      <Card shadow="sm" radius="sm" p="md">
        <Flex justify="space-between" align="center">
          <Group>
            <Badge
              size="lg"
              variant="light"
              color={getStatusColor(transfusion.blood_group)}
            >
              {transfusion.blood_group || 'Completed'}
            </Badge>
            <Text size="sm" c="dimmed">
              Created: {getFormattedDate(transfusion.created_at)}
            </Text>
          </Group>
          <Group>
            <Tooltip label="Edit Transfusion">
              <ActionIcon
                variant="light"
                color="blue"
                size="lg"
                onClick={handleEdit}
              >
                <IconEdit size="1.2rem" />
              </ActionIcon>
            </Tooltip>
            <Tooltip label="Print Record">
              <ActionIcon
                variant="light"
                color="gray"
                size="lg"
                onClick={handlePrint}
              >
                <IconPrinter size="1.2rem" />
              </ActionIcon>
            </Tooltip>
            {/* <Tooltip label="Download PDF">
              <ActionIcon
                variant="light"
                color="green"
                size="lg"
                onClick={handleDownload}
              >
                <IconDownload size="1.2rem" />
              </ActionIcon>
            </Tooltip> */}
          </Group>
        </Flex>
      </Card>

      <Grid gutter="lg">
        {/* Patient Information */}
        <Grid.Col span={{ base: 12, md: 6 }}>
          <Card shadow="sm" radius="sm" p="lg" h="100%">
            <Group mb="md">
              <IconUser size="1.5rem" color="blue" />
              <Text size="lg" fw={600}>
                Patient Information
              </Text>
            </Group>
            <Stack gap="sm">
              <Group justify="space-between">
                <Text size="sm" c="dimmed">
                  Name:
                </Text>
                <Text fw={500}>
                  {transfusion.patient?.first_name}{' '}
                  {transfusion.patient?.last_name}
                </Text>
              </Group>
              <Group justify="space-between">
                <Text size="sm" c="dimmed">
                  Patient ID:
                </Text>
                <Text fw={500}>{transfusion.patient?.id?.slice(-8)}</Text>
              </Group>
              <Group justify="space-between">
                <Text size="sm" c="dimmed">
                  Age:
                </Text>
                <Text fw={500}>{transfusion.patient?.first_name || 'N/A'}</Text>
              </Group>
              <Group justify="space-between">
                <Text size="sm" c="dimmed">
                  Blood Group:
                </Text>
                <Badge variant="light" color="red">
                  {transfusion.blood_group}
                </Badge>
              </Group>
              <Group justify="space-between">
                <Text size="sm" c="dimmed">
                  Contact:
                </Text>
                <Text fw={500}>
                  {transfusion.patient?.phone_number || 'Not provided'}
                </Text>
              </Group>
            </Stack>
          </Card>
        </Grid.Col>

        {/* Hospital & Staff Information */}
        <Grid.Col span={{ base: 12, md: 6 }}>
          <Card shadow="sm" radius="sm" p="lg" h="100%">
            <Group mb="md">
              <IconBuilding size="1.5rem" color="green" />
              <Text size="lg" fw={600}>
                Hospital & Staff
              </Text>
            </Group>
            <Stack gap="sm">
              <Group justify="space-between">
                <Text size="sm" c="dimmed">
                  Hospital:
                </Text>
                <Text fw={500}>
                  {transfusion.hospital?.name || 'Current Hospital'}
                </Text>
              </Group>
              <Group justify="space-between">
                <Text size="sm" c="dimmed">
                  Medical Staff:
                </Text>
                <Text fw={500}>
                  {transfusion.medical_staff?.first_name}{' '}
                  {transfusion.medical_staff?.last_name}
                </Text>
              </Group>
              <Group justify="space-between">
                <Text size="sm" c="dimmed">
                  Role:
                </Text>
                <Badge variant="light" color="blue">
                  {transfusion.medical_staff?.role?.name || 'Medical Staff'}
                </Badge>
              </Group>
              <Group justify="space-between">
                <Text size="sm" c="dimmed">
                  Email:
                </Text>
                <Text fw={500} size="sm">
                  {transfusion.medical_staff?.email}
                </Text>
              </Group>
            </Stack>
          </Card>
        </Grid.Col>

        {/* Transfusion Details */}
        <Grid.Col span={{ base: 12, md: 6 }}>
          <Card shadow="sm" radius="sm" p="lg" h="100%">
            <Group mb="md">
              <IconCalendar size="1.5rem" color="orange" />
              <Text size="lg" fw={600}>
                Transfusion Details
              </Text>
            </Group>
            <Stack gap="sm">
              <Group justify="space-between">
                <Text size="sm" c="dimmed">
                  Usage Date:
                </Text>
                <Text fw={500}>{getFormattedDate(transfusion.usage_date)}</Text>
              </Group>
              <Group justify="space-between">
                <Text size="sm" c="dimmed">
                  Blood Group:
                </Text>
                <Badge variant="filled" color="red" size="lg">
                  {transfusion.blood_group}
                </Badge>
              </Group>
              <Group justify="space-between">
                <Text size="sm" c="dimmed">
                  Total Units:
                </Text>
                <Badge variant="light" color="blue" size="lg">
                  {transfusion.units?.length || 0} Units
                </Badge>
              </Group>
              <Group justify="space-between">
                <Text size="sm" c="dimmed">
                  Total Volume:
                </Text>
                <Text fw={500}>
                  {transfusion.units?.reduce(
                    (total, unit) => total + (unit.quantity || 0),
                    0
                  ) || 0}{' '}
                  ml
                </Text>
              </Group>
            </Stack>
          </Card>
        </Grid.Col>

        {/* Blood Units Used */}
        <Grid.Col span={{ base: 12, md: 6 }}>
          <Card shadow="sm" radius="sm" p="lg" h="100%">
            <Group mb="md">
              <IconDroplet size="1.5rem" color="red" />
              <Text size="lg" fw={600}>
                Blood Units Used
              </Text>
            </Group>
            <Stack gap="xs">
              {transfusion.units && transfusion.units.length > 0 ? (
                transfusion.units.map((unit) => (
                  <Card key={unit.id} withBorder p="sm" radius="sm">
                    <Group justify="space-between" align="flex-start">
                      <Stack gap={4}>
                        <Text fw={500} size="sm">
                          {unit.component_type || 'Whole Blood'}
                        </Text>
                        <Group gap="xs">
                          <Badge variant="light" color="red" size="xs">
                            {unit.donation?.blood_group ||
                              transfusion.blood_group}
                          </Badge>
                          <Badge variant="light" color="blue" size="xs">
                            {unit.quantity || 450}ml
                          </Badge>
                        </Group>
                        <Text size="xs" c="dimmed">
                          Exp: {getFormattedDate(unit.expiry_date)}
                        </Text>
                      </Stack>
                      <Badge
                        variant="light"
                        color={
                          unit.status === BloodUnitStatus.USED
                            ? 'green'
                            : 'orange'
                        }
                        size="xs"
                      >
                        {unit.status || 'Used'}
                      </Badge>
                    </Group>
                  </Card>
                ))
              ) : (
                <Text size="sm" c="dimmed" ta="center" py="md">
                  No blood units recorded
                </Text>
              )}
            </Stack>
          </Card>
        </Grid.Col>

        {/* Notes */}
        {transfusion.notes && (
          <Grid.Col span={12}>
            <Card shadow="sm" radius="sm" p="lg">
              <Group mb="md">
                <IconNotes size="1.5rem" color="gray" />
                <Text size="lg" fw={600}>
                  Notes
                </Text>
              </Group>
              <Text size="sm" style={{ whiteSpace: 'pre-wrap' }}>
                {transfusion.notes}
              </Text>
            </Card>
          </Grid.Col>
        )}

        {/* Audit Information */}
        <Grid.Col span={12}>
          <Card shadow="sm" radius="sm" p="lg">
            <Group mb="md">
              <IconInfoCircle size="1.5rem" color="blue" />
              <Text size="lg" fw={600}>
                Record Information
              </Text>
            </Group>
            <Grid>
              <Grid.Col span={{ base: 12, sm: 6, md: 3 }}>
                <Text size="sm" c="dimmed">
                  Record ID:
                </Text>
                <Text fw={500} size="sm">
                  {transfusion.id}
                </Text>
              </Grid.Col>
              <Grid.Col span={{ base: 12, sm: 6, md: 3 }}>
                <Text size="sm" c="dimmed">
                  Created:
                </Text>
                <Text fw={500} size="sm">
                  {getFormattedDate(transfusion.created_at)}
                </Text>
              </Grid.Col>
              <Grid.Col span={{ base: 12, sm: 6, md: 3 }}>
                <Text size="sm" c="dimmed">
                  Last Updated:
                </Text>
                <Text fw={500} size="sm">
                  {getFormattedDate(transfusion.updated_at)}
                </Text>
              </Grid.Col>
              <Grid.Col span={{ base: 12, sm: 6, md: 3 }}>
                <Text size="sm" c="dimmed">
                  Status:
                </Text>
                <Badge variant="light">{'Completed'}</Badge>
              </Grid.Col>
            </Grid>
          </Card>
        </Grid.Col>
      </Grid>
    </Stack>
  );
}
