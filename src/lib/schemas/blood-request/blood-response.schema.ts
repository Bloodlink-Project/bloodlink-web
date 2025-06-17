import { z } from "zod";


export const bloodResponseSchema = z.object({
    units: z.record(z.string(), z.number().int().min(1, {
        message: 'Please enter a valid number of units',
    })),
    request_id: z.string({ message: 'Please select a request' }).optional(),
})
export type BloodResponseSchema = z.infer<typeof bloodResponseSchema>;