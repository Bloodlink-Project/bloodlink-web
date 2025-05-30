import {
  getBloodComponentColor,
  getBloodGroupColor,
} from '@/components/bloodbank/blood-units/utils';
import type { BloodUnit } from '@/lib/schemas/blood-units/blood-units.schema';
import { getFormattedDate } from '@/shared/date';
import {
  Grid,
  Text,
  Paper,
  Group,
  Badge,
  ThemeIcon,
  useMantineTheme,
  Flex,
} from '@mantine/core';
import {
  IconDroplet,
  IconCalendar,
  IconMapPin,
  IconFlask,
  IconExternalLink,
} from '@tabler/icons-react';

import Link from 'next/link';

interface BloodUnitOverviewProps {
  bloodUnit: BloodUnit;
}

export function HospitalBloodUnitOverview({
  bloodUnit,
}: BloodUnitOverviewProps) {
  const theme = useMantineTheme();

  return (
    <Grid gutter="md">
      {/* Blood Group */}
      <Grid.Col span={{ base: 12, sm: 6, md: 4 }}>
        <Paper
          p="md"
          radius="md"
          withBorder
          style={{
            // backgroundColor: theme.colors.red[0],
            backgroundImage: `linear-gradient(165deg, ${theme.colors.gray[0]} 0%, ${theme.colors.primary[1]} 80%, ${theme.colors.primary[0]} 100%)`,
            transition: 'all 200ms ease',
            '&:hover': {
              transform: 'translateY(-2px)',
              boxShadow: theme.shadows.md,
            },
          }}
        >
          <Group gap="xs" mb={8}>
            <ThemeIcon
              color={'primary'}
              variant="transparent"
              size="lg"
              radius="md"
            >
              <IconDroplet />
            </ThemeIcon>
            <Text fw={600} size="sm">
              Blood Group
            </Text>
          </Group>
          <Badge
            variant="filled"
            color={getBloodGroupColor(bloodUnit.donation?.blood_group)}
            size="lg"
            radius="sm"
          >
            {bloodUnit.donation?.blood_group || 'Not specified'}
          </Badge>
        </Paper>
      </Grid.Col>

      {/* Component Type */}
      <Grid.Col span={{ base: 12, sm: 6, md: 4 }}>
        <Paper
          p="md"
          radius="md"
          withBorder
          style={{
            // backgroundColor: theme.colors.red[0],
            backgroundImage: `linear-gradient(165deg, ${theme.colors.gray[0]} 0%, ${theme.colors.primary[1]} 80%, ${theme.colors.primary[0]} 100%)`,
            transition: 'all 200ms ease',
            '&:hover': {
              transform: 'translateY(-2px)',
              boxShadow: theme.shadows.md,
            },
          }}
        >
          <Group gap="xs" mb={8}>
            <ThemeIcon
              color={'primary'}
              variant="transparent"
              size="lg"
              radius="md"
            >
              <IconDroplet />
            </ThemeIcon>
            <Text fw={600} size="sm">
              Component Type
            </Text>
          </Group>
          <Badge
            variant="filled"
            color={getBloodComponentColor(bloodUnit.component_type)}
            size="lg"
            radius="sm"
          >
            {bloodUnit.component_type || 'Not specified'}
          </Badge>
        </Paper>
      </Grid.Col>

      {/* Quantity */}
      <Grid.Col span={{ base: 12, sm: 6, md: 4 }}>
        <Paper
          p="md"
          radius="md"
          withBorder
          style={{
            // backgroundColor: theme.colors.blue[0],
            backgroundImage: `linear-gradient(165deg, ${theme.colors.gray[0]} 0%, ${theme.colors.primary[1]} 80%, ${theme.colors.primary[0]} 100%)`,
            transition: 'all 200ms ease',
            '&:hover': {
              transform: 'translateY(-2px)',
              boxShadow: theme.shadows.md,
            },
          }}
        >
          <Group gap="xs" mb={8}>
            <ThemeIcon color="blue" variant="transparent" size="lg" radius="md">
              <IconFlask />
            </ThemeIcon>
            <Text fw={600} size="sm">
              Quantity
            </Text>
          </Group>
          <Text size="md" fw={500}>
            {bloodUnit.quantity ? `${bloodUnit.quantity} ml` : '-'}
          </Text>
        </Paper>
      </Grid.Col>

      {/* Expiry Date */}
      <Grid.Col span={{ base: 12, sm: 6, md: 4 }}>
        <Paper
          p="md"
          radius="md"
          withBorder
          style={{
            // backgroundColor: theme.colors.teal[0],
            backgroundImage: `linear-gradient(165deg, ${theme.colors.gray[0]} 0%, ${theme.colors.primary[1]} 80%, ${theme.colors.primary[0]} 100%)`,
            transition: 'all 200ms ease',
            '&:hover': {
              transform: 'translateY(-2px)',
              boxShadow: theme.shadows.md,
            },
          }}
        >
          <Group gap="xs" mb={8}>
            <ThemeIcon color="teal" variant="transparent" size="lg" radius="md">
              <IconCalendar />
            </ThemeIcon>
            <Text fw={600} size="sm">
              Expiry Date
            </Text>
          </Group>
          <Text size="md" fw={500}>
            {getFormattedDate(bloodUnit.expiry_date)}
          </Text>
        </Paper>
      </Grid.Col>

      {/* Current Location */}
      <Grid.Col span={{ base: 12, sm: 6, md: 4 }}>
        <Paper
          p="md"
          radius="md"
          withBorder
          style={{
            // backgroundColor: theme.colors.green[0],
            backgroundImage: `linear-gradient(165deg, ${theme.colors.gray[0]} 0%, ${theme.colors.primary[1]} 80%, ${theme.colors.primary[0]} 100%)`,
            transition: 'all 200ms ease',
            '&:hover': {
              transform: 'translateY(-2px)',
              boxShadow: theme.shadows.md,
            },
          }}
        >
          <Group gap="xs" mb={8}>
            <ThemeIcon
              color="green"
              variant="transparent"
              size="lg"
              radius="md"
            >
              <IconMapPin />
            </ThemeIcon>
            <Text fw={600} size="sm">
              Current Location
            </Text>
          </Group>
          <Text size="md" fw={500}>
            {bloodUnit.current_location_type
              ? bloodUnit.current_hospital
                ? bloodUnit.current_hospital?.name
                : bloodUnit.current_bloodbank
                ? bloodUnit.current_bloodbank.name
                : ''
              : bloodUnit?.donation?.current_bloodbank?.name || '-'}
          </Text>
        </Paper>
      </Grid.Col>

      {/* Donation Detail */}
      <Grid.Col span={{ base: 12, sm: 6, md: 4 }}>
        <Paper
          p="md"
          radius="md"
          withBorder
          style={{
            // backgroundColor: theme.colors.teal[0],
            backgroundImage: `linear-gradient(165deg, ${theme.colors.gray[0]} 0%, ${theme.colors.primary[1]} 80%, ${theme.colors.primary[0]} 100%)`,
            transition: 'all 200ms ease',
            '&:hover': {
              transform: 'translateY(-2px)',
              boxShadow: theme.shadows.md,
            },
          }}
        >
          <Group gap="xs" mb={8}>
            <ThemeIcon color="teal" variant="transparent" size="lg" radius="md">
              <IconCalendar />
            </ThemeIcon>
            <Flex justify="space-between" align="center" gap="sm">
              <Text fw={600} size="sm">
                Donation Detail
              </Text>
              <Link
                href={`/bloodbank/donations/detail/${bloodUnit.donation?.id}`}
              >
                <IconExternalLink size={16} color={theme.colors.primary[6]} />
              </Link>
            </Flex>
          </Group>
          <Text size="md" fw={500}>
            Donated At: {getFormattedDate(bloodUnit.donation?.collection_date)}
          </Text>
        </Paper>
      </Grid.Col>
    </Grid>
  );
}
