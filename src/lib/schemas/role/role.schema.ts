import { z } from "zod";

export const roleSchema = z.object({
    id: z.string().optional().nullable().default(null),
    name: z.string().min(1, {
        message: 'Please enter role name',
    }),
    permissions: z.record(z.string(), z.array(z.string()))
})

export type RoleSchema = z.infer<typeof roleSchema>;

export interface BloodBankRole {
    id: string;
    name: string;
    permissions: Record<ResourceString, ActionString[]>;
    created_at: string | Date;
    updated_at: string | Date;
}

export interface HospitalRole {
    id: string;
    name: string;
    permissions: Record<ResourceString, ActionString[]>;
    hospital_id: string;
    created_at: string | Date;
    updated_at: string | Date;
}


export const resources = [
    "blood_requests",
    "donations",
    "blood_units",
    "blood_test_types",
    "blood_tests",
    "collection_centers",
    "donors",
    "hospitals",
    "recommendations",
    "hospital_users",
    "bloodbank_users",
    "patients",
    "tracking",
    "transfusions"
] as const

export const actions = [
    "read",
    "write",
    "delete"
] as const

export type ResourceString = typeof resources[number];
export type ActionString = typeof actions[number];
export type PermissionString = `${typeof actions[number]}:${typeof resources[number]}`;
