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
  Accordion,
  Loader,
  Grid,
  Stack,
  Divider,
  Card,
  ThemeIcon,
} from '@mantine/core';
import {
  IconDroplet,
  IconCalendar,
  IconFlask,
  IconEdit,
} from '@tabler/icons-react';
import { useDisclosure } from '@mantine/hooks';
import { useAppSelector } from '@/lib/hooks';
import { useBloodTestListQuery } from '@/lib/api/blood-test/blood-test.api';
import {
  formatTestResults,
  getResultStatus,
  getStatusColor,
  getStatusIcon,
} from './utils';
import DonationTestModal from './test-modal';
import { Link } from '@/i18n/navigations';

export default function DonationTestComponent({
  donation,
}: {
  donation: Donation;
}) {
  const theme = useMantineTheme();
  const [testModalOpen, { toggle: toggleTestModal, close: closeTestModal }] =
    useDisclosure(false);

  const user = useAppSelector((state) => state.auth.user);
  const { data: bloodTests, isLoading } = useBloodTestListQuery(
    {
      donation_id__eq: donation.id,
    },
    {
      skip: Boolean(!donation?.id) || !user,
    }
  );

  if (!bloodTests?.items?.length) {
    return (
      <Paper p="lg" radius="md" withBorder>
        <Flex justify={'space-between'} align="center" mb="md">
          <Title order={3} mb="md">
            Test Results
          </Title>
          <Button onClick={toggleTestModal}>Add Test Results</Button>
          <DonationTestModal
            opened={testModalOpen}
            close={closeTestModal}
            donation={donation}
          />
        </Flex>
        {isLoading ? (
          <Loader />
        ) : (
          <Text c="dimmed">
            No test results have been recorded for this donation.
          </Text>
        )}
      </Paper>
    );
  }

  // Sort movements by created_at date if available
  const sortedTests = [...bloodTests?.items].sort((a, b) => {
    const dateA = a.created_at ? new Date(a.created_at).getTime() : 0;
    const dateB = b.created_at ? new Date(b.created_at).getTime() : 0;
    return dateB - dateA; // Most recent first
  });

  return (
    <Paper p="lg" radius="md" withBorder shadow="sm">
      <Flex justify={'space-between'} align="center" mb="xl">
        <Group>
          <ThemeIcon color="blue" variant="light" size="lg" radius="md">
            <IconFlask size={20} />
          </ThemeIcon>
          <Title order={3}>Test Results</Title>
          <Badge color="blue" variant="light">
            {sortedTests.length} {sortedTests.length === 1 ? 'Test' : 'Tests'}
          </Badge>
        </Group>
        <Button onClick={toggleTestModal}>Add Test Results</Button>
        <DonationTestModal
          opened={testModalOpen}
          close={closeTestModal}
          donation={donation}
        />
      </Flex>

      <Stack gap="lg">
        <div>
          <Stack gap="md">
            {bloodTests?.items?.map((test) => {
              const status = getResultStatus(test.result);
              const statusColor = getStatusColor(status);
              const formattedResults = formatTestResults(
                test.result,
                test.test_type
              );

              return (
                <Card
                  key={test.id}
                  padding="lg"
                  radius="md"
                  withBorder
                  shadow="xs"
                >
                  <Grid>
                    <Grid.Col span={{ base: 12, md: 8 }}>
                      <Group mb="sm">
                        <Group>
                          <ThemeIcon
                            color={statusColor}
                            variant="light"
                            size="md"
                            radius="xl"
                          >
                            {getStatusIcon(status)}
                          </ThemeIcon>
                          <div>
                            <Text fw={600} size="md">
                              {test.test_type.name}
                            </Text>
                          </div>
                        </Group>
                        {status !== 'not applicable' && (
                          <Badge color={statusColor} variant="filled" size="md">
                            {status.toUpperCase()}
                          </Badge>
                        )}
                      </Group>

                      {/* Test Results */}
                      {formattedResults.length > 0 && (
                        <Accordion variant="contained" radius="sm">
                          <Accordion.Item value="results">
                            <Accordion.Control>
                              <Text size="sm" fw={500}>
                                View Detailed Results
                              </Text>
                            </Accordion.Control>
                            <Accordion.Panel>
                              <Stack gap="xs">
                                {formattedResults.map((item, index) => (
                                  <Group key={index}>
                                    <Text size="sm" fw={500}>
                                      {item.label}:
                                    </Text>
                                    <Text size="sm">{item.value}</Text>
                                  </Group>
                                ))}
                                {/* {test.test_type.normal_range && (
                                  <>
                                    <Divider my="xs" />
                                    <Group>
                                      <Text size="sm" fw={500} c="dimmed">
                                        Normal Range:
                                      </Text>
                                      <Text size="sm" c="dimmed">
                                        {test.test_type.normal_range}
                                      </Text>
                                    </Group>
                                  </>
                                )} */}
                                {test.result.notes && (
                                  <>
                                    <Divider my="xs" />
                                    <Text size="sm" fw={500} c="dimmed">
                                      Notes:
                                    </Text>
                                    <Text size="sm">
                                      {test?.result?.notes
                                        ? test?.result?.notes?.toString()
                                        : 'No notes provided'}
                                    </Text>
                                  </>
                                )}
                              </Stack>
                            </Accordion.Panel>
                          </Accordion.Item>
                        </Accordion>
                      )}
                    </Grid.Col>

                    <Grid.Col span={{ base: 12, md: 4 }}>
                      <Stack gap="xs" align="flex-end">
                        <Group mb={8}>
                          <Link href={`/bloodbank/blood-tests/${test.id}`}>
                            <IconEdit
                              size={20}
                              color={theme.colors.primary[3]}
                            />
                          </Link>
                        </Group>

                        <Group>
                          <div style={{ textAlign: 'right' }}>
                            <Text size="sm" fw={500}>
                              Tested At
                            </Text>
                            <Text size="xs" c="dimmed">
                              {getFormattedDate(test.tested_at)}
                            </Text>
                          </div>
                          <IconCalendar
                            size={16}
                            color={theme.colors.gray[6]}
                          />
                        </Group>

                        {test.created_at && (
                          <Group>
                            <div style={{ textAlign: 'right' }}>
                              <Text size="sm" fw={500}>
                                Recorded At
                              </Text>
                              <Text size="xs" c="dimmed">
                                {getFormattedDate(test.created_at)}
                              </Text>
                            </div>
                            <IconDroplet
                              size={16}
                              color={theme.colors.gray[6]}
                            />
                          </Group>
                        )}

                        <Text size="xs" c="dimmed" mt="xs">
                          Test ID: {test.id.slice(-8)}
                        </Text>
                      </Stack>
                    </Grid.Col>
                  </Grid>
                </Card>
              );
            })}
          </Stack>
        </div>
      </Stack>
    </Paper>
  );
}
