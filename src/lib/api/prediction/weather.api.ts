'use client';

import { getDateRange } from "@/shared/date";
import { useEffect, useState } from "react";

const WEATHER_API_URL = 'https://api.open-meteo.com/v1/forecast?latitude=9.0192&longitude=38.7525&daily=temperature_2m_max,temperature_2m_min&timezone=Africa%2FCairo'

export const useTemperature = () => {
    const [temperature, setTemperature] = useState<number[]>([
        16.5,
        17.3,
        17.2,
        17.85,
        16.95,
        17.1,
        16.2,
        16.6
    ]);
    const [dateRange, setDateRange] = useState<Date[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchTemperature = async () => {
        try {
            setIsLoading(true);

            const startDate = new Date();
            const endDate = new Date(startDate.getTime() + 7 * 24 * 60 * 60 * 1000); // next 7 days 
            setDateRange(getDateRange(startDate, endDate));

            const response = await fetch(`${WEATHER_API_URL}&start_date=${startDate.toISOString().split('T')[0]}&end_date=${endDate.toISOString().split('T')[0]}`);

            if (!response.ok) {
                setError(`Error: ${response.status} ${response.statusText}`);
                return
            }
            const result = await response.json();

            const maxTemps = result.daily.temperature_2m_max
            const minTemps = result.daily.temperature_2m_min

            const averageTemps = maxTemps.map((maxTemp: number, index: number) => {
                return (maxTemp + minTemps[index]) / 2;
            })

            setTemperature(averageTemps);
        } catch (err) {
            console.error('Error fetching weather data:', err);
            setError("Failed to fetch weather data");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        setError(null);
        fetchTemperature();
    }, []);


    return {
        dateRange,
        temperature,
        isLoading,
        error,
        refetch: fetchTemperature,
    };

}