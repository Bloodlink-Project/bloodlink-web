export const BloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'] as const;
export type BloodType = typeof BloodTypes[number];

export const ComponentTypes = ['Whole Blood', 'Packed Red Cells (RBCs)', 'Plasma (FFP)', 'Platelets', 'Cryoprecipitate', 'Granulocytes (WBCs)'] as const;
export type ComponentType = typeof ComponentTypes[number];