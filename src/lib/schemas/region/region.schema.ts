import { z } from "zod";
import { User } from "../user/user.schema";
import { DonationCenter } from "../donation-center/donation-center.schema";

export const regionSchema = z.object({
    id: z.string().optional().nullable().default(null),
    name: z.string().min(1, {
        message: 'Please enter role name',
    }),
    code: z.string().min(1, {
        message: 'Please enter role code',
    }),
    phone_number: z.string().min(1, {
        message: 'Please enter role phone number',
    }),
    address: z.string().min(1, {
        message: 'Please enter role address',
    }),
    director_id: z.string().min(1, {
        message: 'Please select director',
    }),
})

export type RegionSchema = z.infer<typeof regionSchema>;

export interface Region {
    id: string;
    name: string;
    code: string;
    phone_number: string;
    address: string;
    director_id: string;
    created_at: string | Date;
    director?: User;
    collection_centers?: DonationCenter[];
    staff?: User[];
}