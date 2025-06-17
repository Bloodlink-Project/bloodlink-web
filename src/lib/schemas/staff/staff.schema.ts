import { z } from "zod";

export const bloodBankStaffSchema = z.object({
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
    region_id: z.string({ message: 'Please select region' }).optional().nullable(),
    collection_center_id: z.string({ message: 'Please select collection center' }).optional().nullable(),
})
export type BloodBankStaffSchema = z.infer<typeof bloodBankStaffSchema>;


export const hospitalStaffSchema = z.object({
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
export type HospitalStaffSchema = z.infer<typeof hospitalStaffSchema>;