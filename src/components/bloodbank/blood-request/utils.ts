import { BloodRequestItem } from "@/lib/schemas/blood-request/blood-request.schema";
import { BloodUnit } from "@/lib/schemas/blood-units/blood-units.schema";
import { BloodGroup, BloodUnitStatus, ComponentType } from "@/lib/schemas/common/types";


export const getAvailableUnitsForType = (
    bloodGroup: string,
    componentType: string,
    availableBloodUnits: BloodUnit[]
) => {
    return availableBloodUnits.filter(
        (unit) =>
            unit.component_type === componentType &&
            unit.status === BloodUnitStatus.AVAILABLE &&
            new Date(unit.expiry_date) > new Date() &&
            unit?.donation?.blood_group === bloodGroup &&
            !unit.response
    );
};


export const getTotalAvailableUnits = (
    bloodGroup: string,
    componentType: string,
    availableBloodUnits: BloodUnit[]
) => {
    const units = getAvailableUnitsForType(bloodGroup, componentType, availableBloodUnits);
    return units.length;
};

export const validateQuantity = (
    bloodGroup: string,
    componentType: string,
    requestedUnits: number,
    availableBloodUnits: BloodUnit[]
) => {
    const availableUnits = getTotalAvailableUnits(bloodGroup, componentType, availableBloodUnits);
    return requestedUnits <= availableUnits;
};

type MergedResponseItem = {
    blood_group: BloodGroup;
    component_type: ComponentType;
    quantity: number;
    priorities: { [priority: string]: number };
} & BloodRequestItem;


export function mergeBloodResponseItems(
    items: BloodRequestItem[]
): MergedResponseItem[] {
    const grouped = new Map<string, BloodRequestItem[]>();

    for (const item of items) {
        const key = `${item.blood_group}__${item.component_type}`;
        if (!grouped.has(key)) {
            grouped.set(key, []);
        }
        grouped.get(key)!.push(item);
    }

    const result: MergedResponseItem[] = [];

    for (const [key, groupItems] of grouped.entries()) {
        const [blood_group, component_type] = key.split("__");

        // Sum total quantity
        const totalQuantity = groupItems.reduce((sum, i) => sum + i.quantity, 0);

        // Sum quantities by priority
        const prioritiesMap: { [priority: string]: number } = {};
        for (const item of groupItems) {
            prioritiesMap[item.priority] = (prioritiesMap[item.priority] || 0) + item.quantity;
        }

        result.push({
            ...items[0],
            blood_group: blood_group as BloodGroup,
            component_type: component_type as ComponentType,
            quantity: totalQuantity,
            priorities: prioritiesMap,
        });
    }

    return result;
}


type RequiredMap = Record<string, number>;


export function selectRequiredBloodUnits(
    required: RequiredMap,
    units: BloodUnit[]
): BloodUnit[] {
    const selected: BloodUnit[] = [];

    for (const key of Object.keys(required)) {
        const [blood_group, component_type] = key.split("_");
        const needed = required[key];
        if (needed <= 0) continue;

        const matching = units.filter(
            (unit) =>
                unit.donation?.blood_group === blood_group &&
                unit.component_type === component_type &&
                unit.status === BloodUnitStatus.AVAILABLE &&
                new Date(unit.expiry_date) > new Date() &&
                !unit.response
        );

        selected.push(...matching.slice(0, needed));
    }

    return selected;
}