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
    permissions: Record<string, string[]>;
    created_at: string | Date;
    updated_at: string | Date;
}

export interface HospitalRole {
    id: string;
    name: string;
    permissions: Record<string, string[]>;
    hospital_id: string;
    created_at: string | Date;
    updated_at: string | Date;
}


export const resources = [
    "blood_requests",
    "blood_units",
    "collection_centers",
    "donors",
    "hospitals",
    "recommendations",
    "hospital_users",
    "bloodbank_users",
]

export const actions = [
    "read",
    "write",
    "delete"
]