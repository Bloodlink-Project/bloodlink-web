import { MovementStatus, OwningEntityType } from "@/lib/schemas/common/types";
import { BloodUnitMovement } from "@/lib/schemas/blood-units/blood-unit-movement.schema";
import { BloodUnit } from "@/lib/schemas/blood-units/blood-units.schema";


export const getBloodUnitLocationId = (donation: BloodUnit) => {
    if (!donation.current_location_type) {
        return donation.current_bloodbank_id
    } else if (donation.current_location_type === OwningEntityType.COLLECTION_CENTER) {
        return donation.current_hospital_id
    } else if (donation.current_location_type === OwningEntityType.BLOODBANK) {
        return donation.current_bloodbank_id
    }
    return donation.current_bloodbank_id
}

export const getBloodUnitLocationType = (donation: BloodUnit) => {
    if (!donation.current_location_type) {
        return OwningEntityType.HOSPITAL
    }
    return donation.current_location_type
}


export const getLocationName = (movement: BloodUnitMovement, isSource: boolean) => {
    if (isSource) {
        if (movement.from_type === OwningEntityType.HOSPITAL)
            return `${movement.from_hospital?.name ?? ''} (H)`;
        if (movement.from_type === OwningEntityType.BLOODBANK)
            return `${movement.from_bloodbank?.name ?? ''} (BB)`;
        return 'Unknown Source';
    } else {
        if (movement.to_type === OwningEntityType.HOSPITAL)
            return `${movement.to_hospital?.name ?? ''} (H)`;
        if (movement.to_type === OwningEntityType.BLOODBANK)
            return `${movement.to_bloodbank?.name ?? ''} (BB)`;
        return 'Unknown Destination';
    }
};


export const getStatusStep = (status: MovementStatus) => {
    switch (status) {
        case MovementStatus.INITIATED:
            return 0;
        case MovementStatus.SENDER_PENDING:
            return 1;
        case MovementStatus.READY_FOR_PICKUP:
            return 2;
        case MovementStatus.IN_TRANSIT:
            return 3;
        case MovementStatus.READY_FOR_RECEIVE:
            return 5;
        case MovementStatus.COMPLETED:
            return 6;
        case MovementStatus.CANCELLED:
        case MovementStatus.REJECTED:
            return -1; // Special case for cancelled/rejected
        default:
            return 0;
    }
};


export const getStatusColor = (status: MovementStatus) => {
    switch (status) {
        case MovementStatus.INITIATED:
            return 'blue';
        case MovementStatus.SENDER_PENDING:
            return 'yellow';
        case MovementStatus.READY_FOR_PICKUP:
            return 'teal';
        case MovementStatus.IN_TRANSIT:
            return 'orange';
        case MovementStatus.READY_FOR_RECEIVE:
            return 'indigo';
        case MovementStatus.COMPLETED:
            return 'green';
        case MovementStatus.CANCELLED:
            return 'gray';
        case MovementStatus.REJECTED:
            return 'red';
        default:
            return 'gray';
    }
};


export const getOwingEntityType = (type: OwningEntityType | string) => {
    switch (type) {
        case OwningEntityType.BLOODBANK:
            return 'Blood Bank';
        case OwningEntityType.COLLECTION_CENTER:
            return 'Collection Center';
        case OwningEntityType.HOSPITAL:
            return 'Hospital';
        default:
            return 'Unknown';
    }
}