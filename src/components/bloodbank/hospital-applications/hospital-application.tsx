import DetailHeader from '@/components/common/detail-header';
import {
  Button,
  Card,
  Flex,
  Grid,
  LoadingOverlay,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import React from 'react';
import { useReadQuery as useHospitalReadQuery } from '@/lib/api/hospital/hospital.api';
import { useAppSelector } from '@/lib/hooks';

import { Link } from '@/i18n/navigations';
import { useDisclosure } from '@mantine/hooks';
import { ConfirmDialog } from '@/components/common/dialog';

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
    backUrl: '/bloodbank/hosptials',
  };

  const user = useAppSelector((state) => state.auth.user);
  const { data: hospital, isLoading: isHospitalLoading } = useHospitalReadQuery(
    id,
    { skip: !user }
  );
  const [approveOpened, { toggle: toggleApprove, close: closeApprove }] =
    useDisclosure(false);
  const [rejectOpened, { toggle: toggleReject, close: closeReject }] =
    useDisclosure(false);

  const onApprove = () => {
    closeApprove();
  };
  const onReject = () => {
    closeReject();
  };

  console.log(hospital, '<<<');

  return (
    <Stack>
      <ConfirmDialog
        confirm={onApprove}
        opened={approveOpened}
        description="Would you like to approve hospital application?"
      />
      <ConfirmDialog
        confirm={onReject}
        opened={rejectOpened}
        description="Would you like to reject hospital application?"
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
                  <Link
                    className="cursor-pointer rounded-full bg-[#fdad9d] p-2 px-4 font-semibold text-sm"
                    href={
                      hospital?.license_document?.startsWith('http')
                        ? hospital?.license_document
                        : `https://${hospital?.license_document}`
                    }
                  >
                    View Document
                  </Link>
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
                  <Link
                    className="cursor-pointer rounded-full bg-[#fdad9d] p-2 px-4 font-semibold text-sm"
                    href={
                      hospital?.license_document?.startsWith('http')
                        ? hospital?.license_document
                        : `https://${hospital?.license_document}`
                    }
                  >
                    View Document
                  </Link>
                </Grid.Col>
              </Grid>
            </Flex>
          </Stack>

          <Flex justify={'end'}>
            <Flex className="w-fit gap-4">
              <Button
                type="submit"
                className="ml-auto hover:bg-primary-400 transition-all"
                onClick={toggleApprove}
              >
                Approve
              </Button>
              <Button
                type="submit"
                className="ml-auto hover:bg-primary-400 transition-all"
                onClick={toggleReject}
              >
                Reject
              </Button>
            </Flex>
          </Flex>
        </Stack>
      </Card>
    </Stack>
  );
}
