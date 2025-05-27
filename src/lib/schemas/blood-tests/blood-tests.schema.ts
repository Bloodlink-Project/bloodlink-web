import { z } from "zod";
import { Donation } from "../donation/donation.schema";

export const bloodTestTypeSchema = z.object({
    id: z.string().optional().nullable().default(null),
    name: z.string({ message: 'Please enter descriptive name' }).min(1, {
        message: 'Please enter descriptive name',
    }),
    fields: z.record(
        z.string(),
        z.object({
            name: z.string(),
            type: z.string(),
            options: z.array(z.union([z.string(), z.object({
                value: z.string(),
                label: z.string(),
            })])).optional().default([]),
        })).optional().default({}),
})

export type BloodTestTypeSchema = z.infer<typeof bloodTestTypeSchema>;


export const bloodTestSchema = z.object({
    id: z.string().optional().nullable().default(null),
    donation_id: z.string().uuid({ message: 'Invalid donation' }),
    test_type_id: z.string().uuid({ message: 'Invalid blood test type ID' }),
    tested_at: z.string().min(1, { message: 'Please provide date' }),
    result: z.record(z.string(), z.any()).optional().default({}),
});

export type BloodTestSchema = z.infer<typeof bloodTestSchema>;


export interface BloodTestType {
    id: string;
    name: string;
    fields: Record<string, {
        name: string;
        type: string;
    }>
    created_at?: string | Date;
    updated_at?: string | Date;
}

export interface BloodTest {
    id: string;
    donation_id: string;
    test_type_id: string;
    tested_at: string | Date;
    result: Record<string, {
        value: string | number | boolean | null;
    }>;
    created_at?: string | Date;
    test_type: BloodTestType;
    donation: Donation;
}