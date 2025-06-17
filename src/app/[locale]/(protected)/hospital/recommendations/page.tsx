'use client';

import HospitalForecastChart from '@/components/bloodbank/prediction/hospital-forecast-chart';
import HospitalRecommendationTable from '@/components/bloodbank/prediction/hospital-recommendation';
import DetailHeader from '@/components/common/detail-header';
import {
  PredictionResponse,
  usePrediction,
} from '@/lib/api/prediction/prediction-hook';
import {
  convertToDemandWithBreakdown,
  convertToHospitalFormat,
} from '@/lib/api/prediction/util';
import { useTemperature } from '@/lib/api/prediction/weather.api';
import { useAppSelector } from '@/lib/hooks';
import { Hospital } from '@/lib/schemas/hospital/hospital.schema';
// import { historicalData } from '@/mock/prediction';
import { getDateStats, getDayType, isEthiopianHoliday } from '@/shared/date';
import { Stack, Text, Paper } from '@mantine/core';
import React, { useMemo } from 'react';

export default function PredictionAndRecommendations() {
  const user = useAppSelector((state) => state.auth.user);

  const {
    isLoading: isPredictionLoading,
    prediction,
    predict,
  } = usePrediction();

  const {
    dateRange,
    temperature,
    isLoading: isTemperatureLoading,
  } = useTemperature();

  const handleForecast = async (data: {
    hospitalNames: string[];
    hospitals: Hospital[];
  }) => {
    const futureFeatures = dateRange.map((date, index) => {
      const row = [0, 0, 0, 0, 0, 0, 0, 0];

      const dateDetail = getDateStats(date);

      row[0] = temperature[index] || 0; // Temperature for the date
      row[1] = isEthiopianHoliday(date) ? 1 : 0; // Holiday check
      row[2] = getDayType(date) === 'Weekday' ? 1 : 0; // Weekday check
      row[3] = getDayType(date) === 'Weekend' ? 1 : 0; // Weekend check
      row[4] = dateDetail.dayOfYear || 0; // Day of the year
      row[5] = dateDetail.dayOfMonth || 0; // Day of the month
      row[6] = dateDetail.weekOfYear; // Week of the year
      row[7] = date.getFullYear() || 0; // Year

      return row;
    });

    try {
      await predict(
        {
          future_features: futureFeatures,
          hospitals: data.hospitalNames,
          blood_groups: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
        },
        {
          hospitals: data.hospitals,
          dates: dateRange.map((date) => date.toISOString()),
          temperatures: temperature,
          events: dateRange.map((date) => (isEthiopianHoliday(date) ? 1 : 0)),
        }
      );
    } catch (err) {
      console.error('Error during prediction:', err);
    }
  };

  const hospitalData = useMemo(() => {
    if (user?.hospital && prediction) {
      return convertToHospitalFormat(
        prediction as PredictionResponse,
        [user?.hospital],
        new Date()
      );
    }
  }, [user?.hospital, prediction]);

  const predictionData = useMemo(() => {
    if (prediction && user?.hospital) {
      return convertToDemandWithBreakdown(prediction, new Date(), [
        user?.hospital?.name,
      ]);
    }
  }, [prediction, user?.hospital]);

  return (
    <Stack gap="xl">
      <DetailHeader
        config={{
          title: 'Blood Demand Forecast',
          subTitle: 'View blood demand predictions here',
        }}
      />

      {/* Main Demand Chart */}
      <HospitalForecastChart
        handleForecast={handleForecast}
        predictedData={predictionData ?? []}
        historicalData={[]}
        isLoading={isPredictionLoading || isTemperatureLoading}
      />

      {/* Hospital Demand Table */}
      {hospitalData && (
        <Paper p="lg" withBorder>
          <Text size="lg" fw={600} mb="md">
            {user?.hospital?.name} Blood Inventory Analysis (Next 7 Days)
          </Text>

          <HospitalRecommendationTable
            hospitalData={hospitalData as any}
            showHospitalName={false}
          />
        </Paper>
      )}
    </Stack>
  );
}
