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