'use client';

import {
  Button,
  TextInput,
  Modal,
  Group,
  Stack,
  Flex,
  LoadingOverlay,
  Divider,
  Text,
} from '@mantine/core';

import PatientTable from './emr-patient-data';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { useEmr } from '@/lib/api/emr/useEmr';
import { notifications } from '@mantine/notifications';
import { IconRotateClockwise2 } from '@tabler/icons-react';

export default function OpenEMRConnect() {
  const [modalOpened, setModalOpened] = useState(false);
  const {
    url,
    setUrl,
    username,
    setUsername,
    password,
    setPassword,
    connected,
    message,
    data,
    syncPatients,
    handleDisconnect,
    handleRegister,
    handleToken,
    isLoading,
  } = useEmr(() => {
    setModalOpened(false);
  });

  useEffect(() => {
    if (message && message?.message) {
      notifications.show(message);
    }
  }, [message]);

  return (
    <Stack>
      <LoadingOverlay visible={isLoading} />
      <Flex
        justify={'space-between'}
        direction={'column'}
        gap="lg"
        className="w-2/3"
      >
        <div>
          <Image
            src="/assets/logos/fhir-logo.png"
            alt=""
            width={120}
            height={15}
          />
        </div>
        <div className="flex items-end w-full gap-5">
          <TextInput
            label="FHIR Base URL"
            placeholder="OpenEMR, Bahmni, or any other EMR URL"
            value={url}
            onChange={(e) => setUrl(e.currentTarget.value)}
            withAsterisk
            className="w-1/2"
          />

          {connected ? (
            <Button color="red" onClick={handleDisconnect}>
              Disconnect
            </Button>
          ) : (
            <Button className="w-1/2" onClick={() => setModalOpened(true)}>
              Connect
            </Button>
          )}
        </div>
      </Flex>

      <Group mt="md">
        <Button
          onClick={syncPatients}
          leftSection={<IconRotateClockwise2 />}
          disabled={!connected}
        >
          Sync Patients
        </Button>
      </Group>

      <Modal
        opened={modalOpened}
        onClose={() => setModalOpened(false)}
        title="Enter Credentials"
      >
        <Stack>
          <Stack mt={6}>
            <Text className="text-center">
              Request access from the EMR system.
            </Text>
            <Button onClick={handleRegister}>Register App</Button>
          </Stack>

          <Divider my="sm" label="or" labelPosition="center" />

          <Stack>
            <TextInput
              label="Username"
              value={username}
              onChange={(e) => setUsername(e.currentTarget.value)}
            />
            <TextInput
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.currentTarget.value)}
            />

            <Button onClick={handleToken}>Connect</Button>
          </Stack>
        </Stack>
      </Modal>

      {data && <PatientTable patientData={data} />}
    </Stack>
  );
}
