'use client';

import { constants } from "@/config";
import { useState } from "react";
import { useCreatePredictionMutation } from "./prediction.api";
import { convertPredictionsToDBFormat } from "./util";
import { Hospital } from "@/lib/schemas/hospital/hospital.schema";

export interface PredictionRequest {
    future_features: number[][];
    hospitals: string[];
    blood_groups: string[];
}

export interface PredictionResponse {
    [hospitalWithBloodGroup: string]: number[];
}

export const usePrediction = () => {
    const [prediction, setPrediction] = useState<PredictionResponse | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const [savePrediction] = useCreatePredictionMutation()

    const handlePredict = async (data: PredictionRequest, rawRequest: {
        hospitals: Hospital[],
        dates: string[],
        temperatures: number[],
        events: number[],
    }) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await fetch(`${constants.modelBaseUrl}/predict_all`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            })

            if (!response.ok) {
                setError(`Error: ${response.status} ${response.statusText}`);
            }
            const result = await response.json();

            if (!result || !result.predictions) {
                setError("Invalid response from prediction service");
                return;
            }

            // Rescaled for 450ml units
            const rescaledPredictions = Object.entries(result.predictions).reduce((acc, [key, value]) => {
                const rescaledValues = (value as number[]).map((v: number) => Math.round(v / 5));
                acc[key] = rescaledValues;
                return acc;
            }, {})

            setPrediction(rescaledPredictions)

            try {
                await savePrediction(convertPredictionsToDBFormat({
                    predictions: rescaledPredictions,
                    hospitals: rawRequest.hospitals,
                    dates: rawRequest.dates,
                    temperatures: rawRequest.temperatures || [],
                    events: rawRequest.events || [],
                    predictionDate: new Date().toISOString(),
                })).unwrap();
            } catch (saveError) {
                console.error('Error saving prediction:', saveError);
            }

        } catch (err) {
            console.error('Error fetching prediction:', err);
            setError("Failed to fetch prediction");
        } finally {
            setIsLoading(false);
        }
    };

    return {
        prediction,
        isLoading,
        error,
        predict: handlePredict,
    };

}