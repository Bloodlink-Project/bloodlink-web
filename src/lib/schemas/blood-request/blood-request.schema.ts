import { z } from "zod";

export const bloodRequestSchema = z.object({
    id: z.string().optional().nullable().default(null),
    blood_type: z.string({ message: 'Please enter the blood type' }).min(1, {
        message: 'Please enter the blood type',
    }),
    component_type: z.string({ message: 'Please enter the component type' }).min(1, {
        message: 'Please enter the component type',
    }),
    units: z.number({ message: 'Please enter the number of units' }).min(1, {
        message: 'Please enter the number of units',
    }),
    due_date: z.string({ message: 'Please enter the due date' }).min(1, {
        message: 'Please enter the due date',
    }),
    remark: z.string().optional(),
})
export type BloodRequestSchema = z.infer<typeof bloodRequestSchema>;