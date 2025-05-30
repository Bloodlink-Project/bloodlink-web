import type { Donation } from '@/lib/schemas/donation/donation.schema';
import { getFormattedDate } from '@/shared/date';
import {
  Title,
  Group,
  Text,
  Badge,
  Paper,
  useMantineTheme,
  Flex,
  Button,
  Loader,
  Grid,
  Stack,
  Card,
  ThemeIcon,
  ActionIcon,
} from '@mantine/core';
import {
  IconDroplet,
  IconCalendar,
  IconEdit,
  IconClock,
  IconMapPin,
} from '@tabler/icons-react';
import { useDisclosure } from '@mantine/hooks';
import { useAppSelector } from '@/lib/hooks';
import { useBloodUnitListQuery } from '@/lib/api/blood-unit/blood-unit.api';
import { getStatusColor, getStatusIcon } from './utils';
import DonationBloodUnitsModal from './blood-unit-modal';
import { Link } from '@/i18n/navigations';
import { OwningEntityType } from '@/lib/schemas/common/types';

export default function DonationBloodUnitsComponent({
  donation,
}: {
  donation: Donation;
}) {
  const theme = useMantineTheme();
  const [unitModalOpen, { toggle: toggleUnitModal, close: closeUnitModal }] =
    useDisclosure(false);

  const user = useAppSelector((state) => state.auth.user);
  const { data: bloodUnits, isLoading } = useBloodUnitListQuery(
    {
      donation_id__eq: donation.id,
    },
    {
      skip: Boolean(!donation?.id) || !user,
    }
  );

  if (!bloodUnits?.items?.length) {
    return (
      <Paper p="lg" radius="md" withBorder>
        <Flex justify={'space-between'} align="center" mb="md">
          <Title order={3} mb="md">
            Derived Blood Components
          </Title>
          <Button onClick={toggleUnitModal}>Add Derived Unit</Button>
          <DonationBloodUnitsModal
            opened={unitModalOpen}
            close={closeUnitModal}
            donation={donation}
          />
        </Flex>
        {isLoading ? (
          <Loader />
        ) : (
          <Text c="dimmed">
            No unit results have been recorded for this donation.
          </Text>
        )}
      </Paper>
    );
  }

  // Sort movements by expire date if available
  const sortedUnits = [...bloodUnits?.items].sort((a, b) => {
    const dateA = a.created_at ? new Date(a.created_at).getTime() : 0;
    const dateB = b.created_at ? new Date(b.created_at).getTime() : 0;
    return dateA - dateB; // Nearest date first
  });

  return (
    <Paper p="lg" radius="md" withBorder shadow="sm">
      <Flex justify="space-between" align="center" mb="xl">
        <Group>
          <ThemeIcon color="primary" variant="light" size="lg" radius="md">
            <IconDroplet size={20} />
          </ThemeIcon>
          <div>
            <Title order={3}>Derived Blood Components</Title>
            <Badge color="blue" variant="light" mt={4}>
              {sortedUnits.length} {sortedUnits.length === 1 ? 'Unit' : 'Units'}
            </Badge>
          </div>
        </Group>
        <Button onClick={toggleUnitModal}>Add Derived Unit</Button>
      </Flex>

      <DonationBloodUnitsModal
        opened={unitModalOpen}
        close={closeUnitModal}
        donation={donation}
      />

      <Stack gap="lg">
        {sortedUnits.map((unit) => {
          const statusColor = getStatusColor(unit.status);

          return (
            <Card
              key={unit.id}
              padding="lg"
              radius="md"
              withBorder
              shadow="xs"
              style={{
                borderLeft: `4px solid ${statusColor}`,
              }}
            >
              <Grid>
                <Grid.Col span={{ base: 12, md: 8 }}>
                  <Group mb="sm">
                    <ThemeIcon
                      color={statusColor}
                      variant="light"
                      size="md"
                      radius="xl"
                    >
                      {getStatusIcon(unit.status)}
                    </ThemeIcon>
                    <div>
                      <Text fw={600} size="lg">
                        {unit.component_type}
                      </Text>
                      <Group gap="xs" mt={4}>
                        <Badge color={statusColor} variant="light">
                          {unit.status}
                        </Badge>
                        <Text size="sm" c="dimmed">
                          {unit.quantity} mL
                        </Text>
                      </Group>
                    </div>
                  </Group>

                  <Group gap="xs" mt="sm">
                    <IconMapPin size={16} color={theme.colors.gray[6]} />
                    <Text size="sm" c="dimmed">
                      {unit.current_location_type ===
                        OwningEntityType.BLOODBANK && unit.current_bloodbank
                        ? `${unit.current_bloodbank.name} (${unit.current_bloodbank.code})`
                        : unit.current_location_type ===
                            OwningEntityType.HOSPITAL && unit.current_hospital
                        ? `${unit.current_hospital.name} - ${unit.current_hospital.location}`
                        : unit.current_location_type || 'Unknown Location'}
                    </Text>
                  </Group>
                </Grid.Col>

                <Grid.Col span={{ base: 12, md: 4 }}>
                  <Stack gap="xs" align="flex-end">
                    <Link href={`/bloodbank/blood-units/${unit.id}`}>
                      <ActionIcon variant="subtle" color="gray">
                        <IconEdit size={20} color={theme.colors.primary[3]} />
                      </ActionIcon>
                    </Link>

                    <Group>
                      <div style={{ textAlign: 'right' }}>
                        <Text size="sm" fw={500}>
                          Expires
                        </Text>
                        <Text size="xs" c="dimmed">
                          {getFormattedDate(unit.expiry_date)}
                        </Text>
                      </div>
                      <IconCalendar size={16} color={theme.colors.gray[6]} />
                    </Group>

                    <Group>
                      <div style={{ textAlign: 'right' }}>
                        <Text size="sm" fw={500}>
                          Recorded
                        </Text>
                        <Text size="xs" c="dimmed">
                          {getFormattedDate(unit.created_at)}
                        </Text>
                      </div>
                      <IconClock size={16} color={theme.colors.gray[6]} />
                    </Group>

                    <Text size="xs" c="dimmed" mt="xs">
                      Unit ID: {unit.id.slice(-8)}
                    </Text>
                  </Stack>
                </Grid.Col>
              </Grid>
            </Card>
          );
        })}
      </Stack>
    </Paper>
  );
}
