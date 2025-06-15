import { BloodGroup } from "@/lib/schemas/common/types";
import { Hospital } from "@/lib/schemas/hospital/hospital.schema";
import { BloodDemandPredictionItemBase, Prediction } from "@/lib/schemas/prediction/prediction.schema";


export function convertPredictionsToDBFormat({
    predictions,
    hospitals,
    predictionDate,
    dates = [],
    temperatures = [],
    events = []
}:
    {
        predictions: Record<string, number[]>,
        hospitals: Hospital[],
        dates: string[],
        temperatures: number[],
        events: number[],
        predictionDate?: string
    }
): Prediction {
    const prediction_date = predictionDate || new Date().toISOString();

    // Create hospital name to ID mapping
    const hospitalMap = new Map<string, string>(
        hospitals.map(h => [h.name, h.id])
    );

    const predictionWindow = Math.max(
        ...Object.values(predictions).map(values => values.length)
    );

    // Process each prediction
    const items: BloodDemandPredictionItemBase[] = [];
    for (const [key, predictedUnits] of Object.entries(predictions)) {
        const [hospitalName, bloodGroup] = key.split('_');
        const hospitalId = hospitalMap.get(hospitalName);

        if (!hospitalId) {
            console.warn(`Hospital not found: ${hospitalName}`);
            continue;
        }

        if (predictedUnits.length !== predictionWindow) {
            console.warn(`Prediction data for ${key} has incorrect length (expected ${predictionWindow}, got ${predictedUnits.length})`);
            continue;
        }

        items.push({
            hospital_id: hospitalId,
            blood_group: bloodGroup as BloodGroup,
            dates: [...dates],
            predicted_units: [...predictedUnits],
        });
    }

    return {
        temperature: temperatures.length > 0 ? temperatures[0] : 0,
        events: events.length > 0 ? events[0] : 0,
        prediction_date,
        items
    };
}

export function convertToDemandWithBreakdown(
    predictions: Record<string, number[]>,
    startDate: string | Date,
    hospitalNames?: string[] // Optional filter for specific hospitals
): Array<{
    day: string;
    date: string;
    demand: number;
    bloodGroups: Record<BloodGroup, number>;
    predicted: boolean;
}> {
    const start = new Date(startDate);
    if (isNaN(start.getTime())) {
        throw new Error('Invalid start date');
    }

    const predictionWindow = Math.max(
        ...Object.values(predictions).map(values => values.length)
    );

    // Initialize daily data structure
    const dailyData = Array(predictionWindow).fill(null).map((_, index) => ({
        day: `Day +${index + 1}`,
        date: new Date(start),
        demand: 0,
        bloodGroups: {
            'A+': 0, 'A-': 0, 'B+': 0, 'B-': 0,
            'AB+': 0, 'AB-': 0, 'O+': 0, 'O-': 0
        } as Record<BloodGroup, number>,
        predicted: true
    }));

    // Set proper dates
    dailyData.forEach((day, index) => {
        day.date.setDate(start.getDate() + index);
    });

    // Process each prediction entry
    for (const [key, values] of Object.entries(predictions)) {
        const [hospitalName, bloodType] = key.split('_') as [string, BloodGroup];

        // Skip if hospitalNames is provided and this hospital isn't in the list
        if (hospitalNames && !hospitalNames.includes(hospitalName)) {
            continue;
        }

        // Add each day's value to the corresponding daily total
        values.forEach((value, dayIndex) => {
            dailyData[dayIndex].demand += value;
            dailyData[dayIndex].bloodGroups[bloodType] += value;
        });
    }

    // Format dates and return
    return dailyData.map(day => ({
        ...day,
        date: day.date.toISOString().split('T')[0]
    }));
}

type HospitalPrediction = Record<BloodGroup, number[]>;
type HospitalPredictions = Record<string, HospitalPrediction>;

export function convertToHospitalFormat(predictions: Record<string, number[]>, hospitalsInfo: Hospital[], startDate: string | Date): Array<{
    id: string;
    name: string;
    location: string;
    bloodGroups: Record<BloodGroup, number>;
    dailyDemand: Array<Record<string, number | string>>;
}> {
    const start = new Date(startDate);
    if (isNaN(start.getTime())) {
        throw new Error('Invalid start date');
    }

    // First, organize predictions by hospital
    const hospitalData: HospitalPredictions = {};

    for (const [key, values] of Object.entries(predictions)) {
        const [hospitalName, bloodType] = key.split('_') as [string, BloodGroup];

        if (!hospitalData[hospitalName]) {
            hospitalData[hospitalName] = {} as HospitalPrediction;
        }

        hospitalData[hospitalName][bloodType] = values;
    }

    // Then convert each hospital's data to the desired format
    return hospitalsInfo.map(hospitalInfo => {
        const predictions = hospitalData[hospitalInfo.name];
        if (!predictions) {
            throw new Error(`No predictions found for hospital: ${hospitalInfo.name}`);
        }

        const bloodGroups: Record<BloodGroup, number> = {
            'A+': 0, 'A-': 0, 'B+': 0, 'B-': 0,
            'AB+': 0, 'AB-': 0, 'O+': 0, 'O-': 0
        };

        const dailyDemand: Array<Record<string, number | string>> = [];

        // Initialize dailyDemand for 7 days
        for (let day = 0; day < 7; day++) {
            const adjustedDate = new Date(start);
            adjustedDate.setDate(start.getDate() + day);

            dailyDemand.push({
                day: `Day +${day + 1}`,
                date: adjustedDate.toISOString(),
            });
        }

        // Process each blood type
        for (const [bloodType, values] of Object.entries(predictions)) {
            // Calculate total for bloodGroups
            bloodGroups[bloodType as BloodGroup] = values.reduce((sum, val) => sum + val, 0);

            // Add daily values
            values.forEach((value, day) => {
                dailyDemand[day][bloodType] = value;
            });
        }

        return {
            ...hospitalInfo,
            bloodGroups,
            dailyDemand
        };
    });
}