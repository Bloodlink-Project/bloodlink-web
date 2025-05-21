import { MovementStatus, OwningEntityType } from "@/lib/schemas/common/types";
import { DonationMovement } from "@/lib/schemas/donation/donation-movement.schema";


export const getLocationName = (movement: DonationMovement, isSource: boolean) => {
    if (isSource) {
        if (movement.from_name) return movement.from_name;
        if (movement.from_type === OwningEntityType.COLLECTION_CENTER)
            return `Collection Center (ID: ${movement.from_collection_center_id})`;
        if (movement.from_type === OwningEntityType.BLOODBANK)
            return `Blood Bank (ID: ${movement.from_bloodbank_id})`;
        return 'Unknown Source';
    } else {
        if (movement.to_name) return movement.to_name;
        if (movement.to_type === OwningEntityType.COLLECTION_CENTER)
            return `Collection Center (ID: ${movement.to_collection_center_id})`;
        if (movement.to_type === OwningEntityType.BLOODBANK)
            return `Blood Bank (ID: ${movement.to_bloodbank_id})`;
        if (movement.to_type === OwningEntityType.HOSPITAL)
            return `Hospital (ID: ${movement.to_hospital_id})`;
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
            return 4;
        case MovementStatus.COMPLETED:
            return 5;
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