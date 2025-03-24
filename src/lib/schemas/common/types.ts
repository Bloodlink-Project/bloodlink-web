export const BloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'] as const;
export type BloodType = typeof BloodTypes[number];

export const ComponentTypes = ['Whole Blood', 'Packed Red Cells (RBCs)', 'Plasma (FFP)', 'Platelets', 'Cryoprecipitate', 'Granulocytes (WBCs)'] as const;
export type ComponentType = typeof ComponentTypes[number];

export const GenderTypes = ['Male', 'Female'] as const;
export type GenderType = typeof GenderTypes[number];

export const RoleTypes = ['Doctor', 'Nurse', 'Pharmacist', 'Laboratorist', 'Receptionist', 'Administrator'] as const;
export type RoleType = typeof RoleTypes[number];

export const PriorityTypes = ['High', 'Medium', 'Low'] as const;
export type PriorityType = typeof PriorityTypes[number];

export const StatusTypes = ['Pending', 'Completed', 'Cancelled', 'Approved'] as const;
export type StatusType = typeof StatusTypes[number];