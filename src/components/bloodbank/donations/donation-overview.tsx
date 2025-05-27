import type { Donation } from '@/lib/schemas/donation/donation.schema';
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
  IconUser,
  IconBuildingHospital,
  IconMapPin,
  IconFlask,
} from '@tabler/icons-react';

interface DonationOverviewProps {
  donation: Donation;
}

export function DonationOverview({ donation }: DonationOverviewProps) {
  const theme = useMantineTheme();

  const getBloodGroupColor = (bloodGroup?: string) => {
    if (!bloodGroup) return 'gray';

    if (bloodGroup.includes('AB')) return 'grape';
    if (bloodGroup.includes('A')) return 'red';
    if (bloodGroup.includes('B')) return 'orange';
    if (bloodGroup.includes('O')) return 'blue';

    return 'gray';
  };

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
            color={getBloodGroupColor(donation.blood_group)}
            size="lg"
            radius="sm"
          >
            {donation.blood_group || 'Not specified'}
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
            {donation.quantity ? `${donation.quantity} ml` : '-'}
          </Text>
        </Paper>
      </Grid.Col>

      {/* Collection Date */}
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
              Collection Date
            </Text>
          </Group>
          <Text size="md" fw={500}>
            {getFormattedDate(donation.collection_date)}
          </Text>
        </Paper>
      </Grid.Col>

      {/* Donor */}
      <Grid.Col span={{ base: 12, sm: 6, md: 4 }}>
        <Paper
          p="md"
          radius="md"
          withBorder
          style={{
            // backgroundColor: theme.colors.violet[0],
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
              color="violet"
              variant="transparent"
              size="lg"
              radius="md"
            >
              <IconUser />
            </ThemeIcon>
            <Text fw={600} size="sm">
              Donor
            </Text>
          </Group>
          <Flex gap={'xs'}>
            <Text size="md" fw={500}>
              {donation.donor
                ? `${donation.donor.first_name} ${donation.donor.last_name}`
                : donation.donor_id
                ? `Donor ID: ${donation.donor_id}`
                : '-'}
            </Text>
            {donation.donor?.email && (
              <Text size="sm" c="dimmed" mt={4}>
                ({donation.donor.email})
              </Text>
            )}
          </Flex>
        </Paper>
      </Grid.Col>

      {/* Collection Center */}
      <Grid.Col span={{ base: 12, sm: 6, md: 4 }}>
        <Paper
          p="md"
          radius="md"
          withBorder
          style={{
            // backgroundColor: theme.colors.orange[0],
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
              color="orange"
              variant="transparent"
              size="lg"
              radius="md"
            >
              <IconBuildingHospital />
            </ThemeIcon>
            <Text fw={600} size="sm">
              Collection Center
            </Text>
          </Group>
          <Text size="md" fw={500}>
            {donation.collection_center
              ? donation.collection_center.name
              : donation.collection_center_id
              ? `Center ID: ${donation.collection_center_id}`
              : '-'}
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
            {donation.current_location_type
              ? `${donation.current_location_type}${
                  donation.current_collection_center_id
                    ? ` (Center ID: ${donation.current_collection_center_id})`
                    : donation.current_bloodbank_id
                    ? ` (Bloodbank ID: ${donation.current_bloodbank_id})`
                    : ''
                }`
              : '-'}
          </Text>
        </Paper>
      </Grid.Col>
    </Grid>
  );
}
