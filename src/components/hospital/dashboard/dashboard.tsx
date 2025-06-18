'use client';

import { useBloodRequestListQuery } from '@/lib/api/blood-request/blood-request.api';
import { useBloodUnitMovementListQuery } from '@/lib/api/blood-unit/blood-unit-movement.api';
import { useBloodUnitListQuery } from '@/lib/api/blood-unit/blood-unit.api';
import { useGetHospitalStaffQuery } from '@/lib/api/hospital/hospital.api';
import { usePatientListQuery } from '@/lib/api/patient/patient.api';
import { useAppSelector } from '@/lib/hooks';
import { BloodUnitStatus } from '@/lib/schemas/common/types';
import { getFormattedDate } from '@/shared/date';
import {
  Grid,
  Card,
  Text,
  Group,
  Stack,
  Badge,
  SimpleGrid,
  Container,
  Title,
  ThemeIcon,
  ActionIcon,
  Paper,
} from '@mantine/core';
import {
  IconUsers,
  IconBed,
  IconDroplet,
  IconTruck,
  IconClipboardList,
  IconTrendingUp,
  IconTrendingDown,
  IconLink,
} from '@tabler/icons-react';
import { convertToBloodInventory } from './util';
import { Link } from '@/i18n/navigations';

export default function HospitalDashboard() {
  const user = useAppSelector((state) => state.auth.user);

  const { data: patients } = usePatientListQuery(undefined, {
    skip: !user,
  });

  const { data: medicalStaff } = useGetHospitalStaffQuery(
    {
      hospitalId: user?.hospital?.id ?? '',
    },
    {
      skip: !user,
    }
  );

  const { data: units } = useBloodUnitListQuery(
    {
      current_hospital_id__eq: user?.hospital?.id ?? '',
      status__eq: BloodUnitStatus.AVAILABLE,
      join_by_and: true,
    },
    {
      skip: !user,
    }
  );

  const { data: movingUnits } = useBloodUnitMovementListQuery(
    {
      to_hospital_id__eq: user?.hospital?.id,
      from_hospital_id__eq: user?.hospital?.id,
    },
    {
      skip: !user,
    }
  );

  const { data: requests } = useBloodRequestListQuery(
    {
      hospital_id__eq: user?.hospital?.id,
    },
    {
      skip: !user,
    }
  );

  const statsData = [
    {
      title: 'Total Staff',
      value: medicalStaff?.search_options?.total_count?.toString() || '0',
      change: '+0%',
      changeType: 'positive',
      icon: IconUsers,
      color: 'blue',
      bg: '#E7F5FF',
    },
    {
      title: 'Active Patients',
      value: patients?.search_options?.total_count?.toString() || '0',
      change: '+0%',
      changeType: 'positive',
      icon: IconBed,
      color: 'green',
      bg: '#EBFBEE',
    },
    {
      title: 'Blood Units',
      value: units?.search_options?.total_count?.toString() || '0',
      change: '+0%',
      changeType: 'positive',
      icon: IconDroplet,
      color: 'red',
      bg: '#FFE8E8',
    },
    {
      title: 'Units in Transit',
      value: movingUnits?.search_options?.total_count?.toString() || '0',
      change: '+0%',
      changeType: 'positive',
      icon: IconTruck,
      color: 'orange',
      bg: '#FFF4E6',
    },
    {
      title: 'Blood Requests',
      value: requests?.search_options?.total_count?.toString() || '0',
      change: '+5%',
      changeType: 'positive',
      icon: IconClipboardList,
      color: 'violet',
      bg: '#F3E8FF',
    },
  ];

  return (
    <Container size="xl">
      <Stack gap="xl">
        {/* Header */}
        <Group justify="space-between">
          <div>
            <Title order={1} size="h2" fw={600} c="dark.8">
              Hospital Dashboard
            </Title>
            <Text c="dimmed" size="sm">
              Overview of hospital operations
            </Text>
          </div>
        </Group>

        {/* Stats Cards */}
        <SimpleGrid cols={{ base: 1, sm: 2, md: 3, lg: 5 }} spacing="md">
          {statsData.map((stat) => (
            <Card
              key={stat.title}
              shadow="sm"
              padding="lg"
              radius="md"
              withBorder
            >
              <Group justify="space-between" mb="xs">
                <ThemeIcon
                  size="lg"
                  radius="md"
                  variant="light"
                  color={stat.color}
                  style={{ backgroundColor: stat.bg }}
                >
                  <stat.icon size={20} />
                </ThemeIcon>
                <Group gap={4}>
                  {stat.changeType === 'positive' ? (
                    <IconTrendingUp size={16} color="green" />
                  ) : (
                    <IconTrendingDown size={16} color="red" />
                  )}
                  <Text
                    size="xs"
                    c={stat.changeType === 'positive' ? 'green' : 'red'}
                    fw={500}
                  >
                    {stat.change}
                  </Text>
                </Group>
              </Group>
              <Text size="xl" fw={700} c="dark.8">
                {stat.value}
              </Text>
              <Text size="sm" c="dimmed">
                {stat.title}
              </Text>
            </Card>
          ))}
        </SimpleGrid>

        {/* Main Content Grid */}
        <Grid>
          {/* Recent Blood Requests */}
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Card shadow="sm" padding="lg" radius="md" withBorder h="100%">
              <Group justify="space-between" mb="md">
                <Title order={3} size="h4">
                  Recent Blood Requests
                </Title>
                <ActionIcon variant="subtle" color="gray">
                  <Link href={`/hospital/requests`} passHref>
                    <IconLink size={16} />
                  </Link>
                </ActionIcon>
              </Group>
              <Stack gap="sm">
                {requests?.items?.slice(0, 5)?.map((request, index) => (
                  <Paper key={index} p="sm" withBorder radius="md">
                    <Group justify="space-between">
                      <Group>
                        <ThemeIcon
                          size="sm"
                          radius="xl"
                          color={
                            request.items?.[0]?.priority === 'High'
                              ? 'red'
                              : request.items?.[0]?.priority === 'Medium'
                              ? 'orange'
                              : 'green'
                          }
                        >
                          <IconDroplet size={12} />
                        </ThemeIcon>
                        <div>
                          <Badge
                            size="xs"
                            color={
                              request.items?.[0]?.priority === 'High'
                                ? 'red'
                                : request.items?.[0]?.priority === 'Medium'
                                ? 'orange'
                                : 'green'
                            }
                          >
                            {request.items?.[0]?.priority}
                          </Badge>
                          <Text size="xs" c="dimmed">
                            {request.items
                              ?.map(
                                (item) =>
                                  `${item.blood_group} ${item.quantity} units`
                              )
                              ?.join(', ')}{' '}
                          </Text>
                        </div>
                      </Group>
                      <div style={{ textAlign: 'right' }}>
                        <Text size="xs" c="dimmed">
                          {getFormattedDate(request.created_at)}
                        </Text>
                      </div>
                    </Group>
                  </Paper>
                ))}
              </Stack>
            </Card>
          </Grid.Col>

          {/* Blood Inventory Status */}
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Card shadow="sm" padding="lg" radius="md" withBorder h="100%">
              <Group justify="space-between" mb="md">
                <Title order={3} size="h4">
                  Blood Inventory Status
                </Title>
                <Badge variant="light" color="blue">
                  {units?.search_options?.total_count} Total Units
                </Badge>
              </Group>

              <Grid>
                {convertToBloodInventory(units?.items ?? []).map((blood) => (
                  <Grid.Col span={6} key={blood.type}>
                    <Group key={blood.type} justify="space-between">
                      <Group>
                        <ThemeIcon
                          size="sm"
                          color={blood.color}
                          variant="light"
                        >
                          <IconDroplet size={12} />
                        </ThemeIcon>
                        <div>
                          <Text size="sm" fw={500}>
                            {blood.type}
                          </Text>
                          <Text size="xs" c="dimmed">
                            {blood.units} units ({blood.quantity} ml)
                          </Text>
                        </div>
                      </Group>
                    </Group>
                  </Grid.Col>
                ))}
              </Grid>
            </Card>
          </Grid.Col>
        </Grid>
      </Stack>
    </Container>
  );
}
