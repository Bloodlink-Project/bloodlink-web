import { BloodUnit } from "@/lib/schemas/blood-units/blood-units.schema";
import { BloodTypes } from "@/lib/schemas/common/types";

const COLOR_MAP: Record<string, string> = {
    'O+': 'red',
    'A+': 'blue',
    'B+': 'green',
    'AB+': 'orange',
    'O-': 'violet',
    'A-': 'pink',
};

export function convertToBloodInventory(units: BloodUnit[]) {
    const grouped: Record<string, number> = BloodTypes.reduce((acc, type) => {
        acc[type] = 0;
        return acc;
    }, {} as Record<string, number>);

    const groupedCount: Record<string, number> = BloodTypes.reduce((acc, type) => {
        acc[type] = 0;
        return acc;
    }, {} as Record<string, number>);


    for (const unit of units) {
        const type = unit.donation?.blood_group || 'Unknown';
        if (!grouped[type]) grouped[type] = 0;
        grouped[type] += unit.quantity;
        groupedCount[type] += 1;
    }

    const total = Object.values(grouped).reduce((sum, q) => sum + q, 0);

    const bloodInventory = Object.entries(grouped).map(([type, quantity]) => ({
        type,
        quantity: quantity,
        units: groupedCount[type],
        percentage: Math.round((quantity / total) * 100),
        color: COLOR_MAP[type] ?? 'gray',
    }));

    return bloodInventory;
}