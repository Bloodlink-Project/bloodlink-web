import { BloodGroup } from "../common/types";

export interface BloodDemandPredictionItemBase {
    hospital_id: string;
    blood_group: BloodGroup;
    dates: string[];
    predicted_units: number[];
}

export interface Prediction {
    prediction_date?: string;
    temperature: number;
    events?: number;
    items: BloodDemandPredictionItemBase[];
}