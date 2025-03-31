import { z } from "zod";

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
        })).optional().default({}),
})

export type BloodTestTypeSchema = z.infer<typeof bloodTestTypeSchema>;



export interface BloodTestType {
    id: string;
    name: string;
    fields: Record<string, any>
}

export interface BloodTest {
    id: string
}