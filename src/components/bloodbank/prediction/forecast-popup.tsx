import { useGetHospitalsQuery } from '@/lib/api/hospital/hospital.api';
import { useAppSelector } from '@/lib/hooks';
import { HospitalAccountStatus } from '@/lib/schemas/common/types';
import { Hospital } from '@/lib/schemas/hospital/hospital.schema';
import { seededHospitals } from '@/mock/prediction';
import { getFormattedDate } from '@/shared/date';
import {
  Alert,
  Button,
  Checkbox,
  Group,
  Loader,
  Modal,
  Text,
  Stack,
  Divider,
  Flex,
  Tooltip,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import {
  IconActivity,
  IconCalendar,
  IconInfoCircle,
} from '@tabler/icons-react';
import React, { useState } from 'react';

interface ForecastPopupProps {
  isLoading?: boolean;
  showForecast?: boolean;
  handleForecast: (data: {
    hospitalNames: string[];
    hospitals: Hospital[];
  }) => Promise<void>;
}

export default function ForecastPopup({
  isLoading,
  showForecast,
  handleForecast,
}: ForecastPopupProps) {
  const [open, { close: closeModal, open: openModal }] = useDisclosure();

  const user = useAppSelector((state) => state.auth.user);
  const { data, isLoading: isHospitalLoading } = useGetHospitalsQuery(
    {
      status__eq: HospitalAccountStatus.VERIFIED,
    },
    { skip: !user }
  );

  const [selectedHospitals, setSelectedHospitals] = useState<string[]>([]);
  const [validationError, setValidationError] = useState<string>('');

  const isAllSelected =
    data?.items?.length &&
    data?.items?.length > 0 &&
    selectedHospitals.length === data.items.length;

  const handleSelectAll = () => {
    if (isAllSelected) {
      // Deselect all
      setSelectedHospitals([]);
    } else {
      // Select all
      const allHospitalIds =
        data?.items
          ?.filter((hospital) => seededHospitals.includes(hospital.name))
          .map((hospital) => hospital.id) || [];
      setSelectedHospitals(allHospitalIds);
    }
    setValidationError('');
  };

  const handleHospitalToggle = (hospitalId: string) => {
    setSelectedHospitals((prev) => {
      const newSelection = prev.includes(hospitalId)
        ? prev.filter((id) => id !== hospitalId)
        : [...prev, hospitalId];

      if (newSelection.length > 0) {
        setValidationError('');
      }

      return newSelection;
    });
  };

  const handleSubmit = async () => {
    if (selectedHospitals.length === 0) {
      setValidationError('Please select at least one hospital');
      return;
    }

    if (handleForecast) {
      const hospitals =
        data?.items.filter((hospital: Hospital) =>
          selectedHospitals.includes(hospital.id)
        ) ?? [];

      const hospitalNames =
        hospitals.map((hospital: Hospital) => hospital.name) || [];

      await handleForecast({ hospitalNames, hospitals });
    }

    closeModal();
  };

  const handleCancel = () => {
    setSelectedHospitals([]);
    setValidationError('');
    closeModal();
  };

  return (
    <>
      <Button
        leftSection={
          isLoading ? <Loader size="xs" /> : <IconActivity size={16} />
        }
        onClick={openModal}
        disabled={isLoading}
        variant={showForecast ? 'light' : 'filled'}
      >
        {isLoading
          ? 'Computing...'
          : showForecast
          ? 'Forecast Complete'
          : 'Forecast Demand'}
      </Button>

      <Modal
        opened={open}
        onClose={handleCancel}
        title="Forecast Demand"
        size="lg"
        centered
      >
        <Stack gap="md">
          {/* Last Prediction Date */}
          <Group gap="xs">
            <IconCalendar size={16} />
            <Text size="sm" c="dimmed">
              Last prediction: {getFormattedDate(new Date())}
            </Text>
          </Group>

          <Divider />

          {/* Hospital Selection */}
          <div>
            <Flex justify="space-between" align="center" mb="sm">
              <Text fw={500} mb="sm">
                Select Hospitals for Forecast
              </Text>
              {data?.items?.length && data?.items?.length > 0 && (
                <Button
                  variant="subtle"
                  size="xs"
                  onClick={handleSelectAll}
                  disabled={isHospitalLoading}
                >
                  {isAllSelected ? 'Deselect All' : 'Select All'}
                </Button>
              )}
            </Flex>

            {isHospitalLoading ? (
              <Group justify="center" p="xl">
                <Loader />
              </Group>
            ) : (
              <Stack gap="xs">
                {data?.items?.length ? (
                  data.items.map((hospital: Hospital) => {
                    const isHospitalEligible = seededHospitals.includes(
                      hospital.name
                    );

                    if (!isHospitalEligible) {
                      return (
                        <Tooltip
                          key={hospital.id}
                          label="Predictive analytics unavailable due to insufficient historical data."
                        >
                          <Checkbox
                            key={hospital.id}
                            label={hospital.name}
                            checked={false}
                            readOnly
                          />
                        </Tooltip>
                      );
                    }

                    return (
                      <Checkbox
                        key={hospital.id}
                        label={hospital.name}
                        checked={
                          selectedHospitals.includes(hospital.id) &&
                          isHospitalEligible
                        }
                        onChange={() => handleHospitalToggle(hospital.id)}
                      />
                    );
                  })
                ) : (
                  <Alert
                    icon={<IconInfoCircle size={16} />}
                    title="No hospitals available"
                    color="blue"
                  >
                    No verified hospitals are available for forecasting at this
                    time.
                  </Alert>
                )}
              </Stack>
            )}
          </div>

          {/* Validation Error */}
          {validationError && (
            <Alert color="red" variant="light">
              {validationError}
            </Alert>
          )}

          {/* Selection Summary */}
          {selectedHospitals.length > 0 && (
            <Text size="sm" c="dimmed">
              {selectedHospitals.length} hospital
              {selectedHospitals.length !== 1 ? 's' : ''} selected
            </Text>
          )}

          <Group justify="flex-end" gap="sm">
            <Button
              variant="subtle"
              onClick={handleCancel}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={isLoading || selectedHospitals.length === 0}
              loading={isLoading}
            >
              Start Forecast
            </Button>
          </Group>
        </Stack>
      </Modal>
    </>
  );
}
