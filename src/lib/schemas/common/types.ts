import { Select } from "@mantine/core";

export const BloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'] as const;
export type BloodType = typeof BloodTypes[number];

export const ComponentTypes = ['Whole Blood', 'Packed Red Cells (RBCs)', 'Plasma (FFP)', 'Platelets', 'Cryoprecipitate', 'Granulocytes (WBCs)'] as const;
export type ComponentType = typeof ComponentTypes[number];

export const GenderTypes = ['Male', 'Female'] as const;
export type GenderType = typeof GenderTypes[number];

export const PriorityTypes = ['High', 'Medium', 'Low'] as const;
export type PriorityType = typeof PriorityTypes[number];

export const StatusTypes = ['Pending', 'Completed', 'Cancelled', 'Approved'] as const;
export type StatusType = typeof StatusTypes[number];

export const FieldTypes = ['Text', 'Number', 'Date', 'Select'] as const
export enum FieldType {
    TEXT = 'Text',
    NUMBER = 'Number',
    DATE = 'Date',
    SELECT = 'Select'
}

export const TestVerdictTypes = ['Pass', 'Fail', 'Inconclusive', 'Not Applicable'] as const;
export enum TestVerdict {
    PASS = "Pass",
    FAIL = "Fail",
    INCONCLUSIVE = "Inconclusive",
    NOT_APPLICABLE = "Not Applicable"
}

export enum AccountType {
    BLOODBANK = "Bloodbank",
    HOSPITAL = 'Hospital',
    DONOR = 'Donor'
};

export enum Gender {
    MALE = "Male",
    FEMALE = "Female"
}

export enum BloodGroup {
    A_POSITIVE = "A+",
    A_NEGATIVE = "A-",
    B_POSITIVE = "B+",
    B_NEGATIVE = "B-",
    AB_POSITIVE = "AB+",
    AB_NEGATIVE = "AB-",
    O_POSITIVE = "O+",
    O_NEGATIVE = "O-"
}

export enum BloodComponent {
    WHOLE_BLOOD = "Whole Blood",
    RBCs = "Packed Red Cells (RBCs)",
    FFP = "Plasma (FFP)",
    PLATELETS = "Platelets",
    CRYOPRECIPITATE = "Cryoprecipitate",
    WBCs = "Granulocytes (WBCs)",
}

export enum BloodRequestPriority {
    CRITICAL = "Critical",
    HIGH = "High",
    MEDIUM = "Medium",
    LOW = "Low"
}

export enum HospitalAccountStatus {
    PENDING = "Pending",
    VERIFIED = "Verified",
    REJECTED = "Rejected"
}

export enum BloodUnitStatus {
    AVAILABLE = "Available",
    USED = "Used",
    DISCARDED = "Expired"
}

export enum BloodRequestStatus {
    PENDING = "Pending",
    APPROVED = "Approved",
    REJECTED = "Rejected",
    CANCELLED = "Cancelled",
    DISPATCHED = "Dispatched",
    FULFILLED = "Fulfilled"
}

export enum DonationStatus {
    STORED = "stored",
    TESTED = "tested",
    QUARANTINED = "quarantined",
    RESERVED = "reserved",
    TRANSFERRED = "transferred",
    USED = "used",
    EXPIRED = "expired"
}

export enum NotificationStatus {
    PENDING = "Pending",
    SENT = "Sent",
    FAILED = "Failed"
}

export enum OwningEntityType {
    BLOODBANK = "bloodbank",
    COLLECTION_CENTER = "collection_center",
    HOSPITAL = "hospital"
}

export enum MovementStatus {
    INITIATED = 'initiated',
    SENDER_PENDING = 'sender_pending',
    READY_FOR_PICKUP = 'ready',
    IN_TRANSIT = 'in_transit',
    READY_FOR_RECEIVE = 'arrived',
    COMPLETED = 'completed',
    CANCELLED = 'cancelled',
    REJECTED = 'rejected',
}