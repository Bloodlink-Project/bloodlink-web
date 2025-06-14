'use client';

import { constants } from "@/config";
import { useState } from "react";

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

    const handlePredict = async (data: PredictionRequest) => {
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

            setPrediction(result?.predictions)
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