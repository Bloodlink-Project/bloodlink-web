'use client';

import DetailHeader from '@/components/common/detail-header';
import {
  Badge,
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
  useGetHospitalContactPersonQuery,
  useReadHospitalQuery,
} from '@/lib/api/hospital/hospital.api';
import { useAppSelector } from '@/lib/hooks';

import { Link } from '@/i18n/navigations';
import { statusColors } from '@/shared/status-colors';
import { useHospitalApplicationDocument } from '@/lib/api/hospital/hospital-hook';

interface HospitalApplicationReviewFormProps {
  id: string;
}

export default function HospitalDetail({
  id,
}: HospitalApplicationReviewFormProps) {
  const config = {
    title: 'Hospital Detail',
    subTitle: 'View hospital details',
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

  const { url: hospitalApplicationDocumentUrl } =
    useHospitalApplicationDocument(hospital);

  return (
    <Stack>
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
        </Stack>
      </Card>
    </Stack>
  );
}
