import { BloodRequestItem } from "@/lib/schemas/blood-request/blood-request.schema"
import { BloodRequestPriority, BloodRequestStatus } from "@/lib/schemas/common/types"

export const getStatusColor = (status: BloodRequestStatus) => {
    switch (status) {
        case BloodRequestStatus.PENDING:
            return "yellow"
        case BloodRequestStatus.FULFILLED:
            return "green"
        case BloodRequestStatus.REJECTED:
            return "red"
        case BloodRequestStatus.APPROVED:
            return "blue"
        case BloodRequestStatus.CANCELLED:
            return "gray"
        case BloodRequestStatus.DISPATCHED:
            return "orange"
        default:
            return "gray"
    }
}


export const getPriorityColor = (priority: BloodRequestPriority) => {
    switch (priority) {
        case BloodRequestPriority.CRITICAL:
            return "red"
        case BloodRequestPriority.HIGH:
            return "orange"
        case BloodRequestPriority.MEDIUM:
            return "yellow"
        case BloodRequestPriority.LOW:
            return "green"
        default:
            return "gray"
    }
}


export function mergeBloodRequestItems(items: BloodRequestItem[]): BloodRequestItem[] {
    const mergedMap = new Map<string, BloodRequestItem>();

    for (const item of items) {
        const key = `${item.blood_group}__${item.component_type}__${item.priority}`;

        if (mergedMap.has(key)) {
            mergedMap.get(key)!.quantity += item.quantity;
        } else {
            mergedMap.set(key, { ...item });
        }
    }

    return Array.from(mergedMap.values());
}