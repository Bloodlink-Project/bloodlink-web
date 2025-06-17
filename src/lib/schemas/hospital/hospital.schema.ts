import { z } from "zod";

export const hospitalSchema = z.object({
    id: z.string().optional().nullable().default(null),
    name: z.string().min(1, {
        message: 'Please enter your hospital name',
    }),
    location: z.string().min(1, {
        message: 'Please enter your hospital location',
    }),
    license_document: z.string().min(1, {
        message: 'Please upload your license document or attach link'
    }),
    status: z.string().min(1, {
        message: 'Please select application status',
    }),
    fhir_url: z.string().optional().nullable().default(null),
})
export type HospitalSchema = z.infer<typeof hospitalSchema>;

export enum HospitalAccountStatus {
    Verified = 'Verified',
    Pending = 'Pending',
    Rejected = 'Rejected',
}
export interface Hospital {
    id: string;
    name: string;
    location: string;
    license_document: string;
    status: HospitalAccountStatus;
    created_at: string | Date;
    fhir_url?: string;
}

