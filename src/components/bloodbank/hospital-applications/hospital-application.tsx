'use client';

import DetailHeader from '@/components/common/detail-header';
import {
  Badge,
  Button,
  Card,
  Flex,
  Grid,
  Loader,
  LoadingOverlay,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import React from 'react';
import {
  useApproveHospitalMutation,
  useGetHospitalContactPersonQuery,
  useReadHospitalQuery,
  useRejectHospitalMutation,
} from '@/lib/api/hospital/hospital.api';
import { useAppSelector } from '@/lib/hooks';

import { Link } from '@/i18n/navigations';
import { useDisclosure } from '@mantine/hooks';
import { ConfirmDialog } from '@/components/common/dialog';
import { notifications } from '@mantine/notifications';
import { HospitalAccountStatus } from '@/lib/schemas/hospital/hospital.schema';
import { statusColors } from '@/shared/status-colors';
import { useHospitalApplicationDocument } from '@/lib/api/hospital/hospital-hook';

interface HospitalApplicationReviewFormProps {
  id: string;
}

export default function HospitalApplicationReviewFormComponent({
  id,
}: HospitalApplicationReviewFormProps) {
  const config = {
    title: 'Review Hospital Application',
    subTitle: 'Review the hospital application details',
    showBack: true,
    backUrl: '/bloodbank/hospitals',
  };

  const user = useAppSelector((state) => state.auth.user);
  const { data: hospital, isLoading: isHospitalLoading } = useReadHospitalQuery(
    id,
    { skip: !user }
  );
  const { data: hospitalContactPerson } = useGetHospitalContactPersonQuery(
    { hospitalId: id },
    {
      skip: !user,
    }
  );
  const [approveOpened, { toggle: toggleApprove, close: closeApprove }] =
    useDisclosure(false);
  const [rejectOpened, { toggle: toggleReject, close: closeReject }] =
    useDisclosure(false);

  const [approveHospital, { isLoading: isHospitalApprovalLoading }] =
    useApproveHospitalMutation();
  const [rejectHospital, { isLoading: isHospitalRejectionLoading }] =
    useRejectHospitalMutation();

  const { url: hospitalApplicationDocumentUrl } =
    useHospitalApplicationDocument(hospital);

  const onApprove = async () => {
    try {
      await approveHospital({ hospitalId: id });
      notifications.show({
        message: 'Hospital application approved successfully',
        color: 'green',
      });
    } catch (error) {
      console.log(error);
      notifications.show({
        message: 'Failed to approve hospital application',
      });
    } finally {
      closeApprove();
    }
  };

  const onReject = async () => {
    try {
      await rejectHospital({ hospitalId: id });

      notifications.show({
        message: 'Hospital application rejected successfully',
        color: 'green',
      });
    } catch (error) {
      console.log(error);
      notifications.show({
        message: 'Failed to reject hospital application',
      });
    } finally {
      closeReject();
    }
  };

  return (
    <Stack>
      <ConfirmDialog
        close={closeApprove}
        confirm={onApprove}
        opened={approveOpened}
        description="Would you like to approve hospital application?"
        isActionLoading={isHospitalApprovalLoading}
      />
      <ConfirmDialog
        close={closeReject}
        confirm={onReject}
        opened={rejectOpened}
        description="Would you like to reject hospital application?"
        isActionLoading={isHospitalRejectionLoading}
      />

      <DetailHeader config={config} />

      <Card shadow="sm" radius="sm" p="lg">
        <LoadingOverlay visible={isHospitalLoading} />
        <Stack>
          <Stack gap={'lg'}>
            <Title size={'xl'}>Hospital Information</Title>
            <Flex className="w-3/5 gap-4">
              <Grid columns={2} className="w-full">
                <Grid.Col span={1}>
                  <Title className="w-1/2" c="dimmed" size="md">
                    Name
                  </Title>
                </Grid.Col>
                <Grid.Col span={1}>
                  <Text className="w-1/2">{hospital?.name}</Text>
                </Grid.Col>

                <Grid.Col span={1}>
                  <Title className="w-1/2" c="dimmed" size="md">
                    Address
                  </Title>
                </Grid.Col>
                <Grid.Col span={1}>
                  <Text className="w-1/2">{hospital?.location}</Text>
                </Grid.Col>

                <Grid.Col span={1}>
                  <Title className="w-1/2" c="dimmed" size="md">
                    License Document
                  </Title>
                </Grid.Col>
                <Grid.Col span={1}>
                  {hospitalApplicationDocumentUrl ? (
                    <Link
                      className="cursor-pointer rounded-full bg-[#fdad9d] p-2 px-4 font-semibold text-sm"
                      href={hospitalApplicationDocumentUrl ?? ''}
                      target="_blank"
                    >
                      View Document
                    </Link>
                  ) : (
                    <Loader size="xs" color="gray" />
                  )}
                </Grid.Col>

                <Grid.Col span={1}>
                  <Title className="w-1/2" c="dimmed" size="md">
                    Account Status
                  </Title>
                </Grid.Col>
                <Grid.Col span={1}>
                  {hospital && (
                    <Badge color={statusColors[hospital.status]} w="42%">
                      {hospital.status}
                    </Badge>
                  )}
                </Grid.Col>
              </Grid>
            </Flex>
          </Stack>

          <Stack gap={'lg'} mt={16}>
            <Title size={'xl'}>Contact Person Information</Title>
            <Flex className="w-3/5 gap-4">
              <Grid columns={2} className="w-full">
                <Grid.Col span={1}>
                  <Title className="w-1/2" c="dimmed" size="md">
                    Name
                  </Title>
                </Grid.Col>
                <Grid.Col span={1}>
                  <Text className="w-1/2">
                    {hospitalContactPerson?.first_name}{' '}
                    {hospitalContactPerson?.last_name}
                  </Text>
                </Grid.Col>

                <Grid.Col span={1}>
                  <Title className="w-1/2" c="dimmed" size="md">
                    Email
                  </Title>
                </Grid.Col>
                <Grid.Col span={1}>{hospitalContactPerson?.email}</Grid.Col>
              </Grid>
            </Flex>
          </Stack>

          <Flex justify={'end'}>
            <Flex className="w-fit gap-4">
              {hospital &&
                hospital.status !== HospitalAccountStatus.Verified && (
                  <Button
                    type="submit"
                    className="ml-auto hover:bg-primary-400 transition-all"
                    onClick={toggleApprove}
                  >
                    Approve
                  </Button>
                )}

              {hospital &&
                hospital.status !== HospitalAccountStatus.Rejected && (
                  <Button
                    type="submit"
                    className="ml-auto hover:bg-primary-400 transition-all"
                    onClick={toggleReject}
                  >
                    Reject
                  </Button>
                )}
            </Flex>
          </Flex>
        </Stack>
      </Card>
    </Stack>
  );
}
