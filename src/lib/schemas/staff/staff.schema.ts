import { z } from "zod";

export const staffSchema = z.object({
    id: z.string().optional().nullable().default(null),
    first_name: z.string({ message: 'Please enter first name' }).min(1, {
        message: 'Please enter first name',
    }),
    last_name: z.string({ message: 'Please enter last name' }).min(1, {
        message: 'Please enter last name',
    }),
    email: z.string({ message: 'Please enter email' }).email({
        message: 'Please enter valid email',
    }),
    role: z.string({ message: 'Please enter position' }).min(1, {
        message: 'Please enter position',
    }),
    gender: z.string({ message: 'Please enter gender' }).min(1, {
        message: 'Please enter gender',
    }),
    phone_number: z.string({ message: 'Please enter phone number' }).min(8, {
        message: 'Please enter a valid phone number',
    }),
})
export type StaffSchema = z.infer<typeof staffSchema>;