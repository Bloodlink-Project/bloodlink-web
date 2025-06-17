import { z } from "zod";
import { User } from "../user/user.schema";
import { Region } from "../region/region.schema";

export const donationCenterSchema = z.object({
    id: z.string().optional().nullable().default(null),
    name: z.string().min(1, {
        message: 'Please enter donation center name',
    }),
    location: z.string().min(1, {
        message: 'Please enter donation center location name',
    }),
    contact: z.string().min(1, {
        message: 'Please enter donation center contact',
    }),
    latitude: z.number({
        message: 'Please enter donation center latitude',
    }),
    longitude: z.number({
        message: 'Please upload donation center longitude',
    }),
    opens_at: z.string().min(1, {
        message: 'Please enter donation center opening time',
    }),
    closes_at: z.string().min(1, {
        message: 'Please enter donation center closing time',
    }),
    is_active: z.boolean().default(true),
    manager_id: z.string().min(1, {
        message: 'Please select donation center manager',
    }),
    region_id: z.string().min(1, {
        message: 'Please select region',
    }),
})
export type DonationCenterSchema = z.infer<typeof donationCenterSchema>;


export interface DonationCenter {
    id: string;
    name: string;
    location: string;
    opens_at: string;
    closes_at: string;
    contact: string
    is_active: boolean
    latitude: number
    longitude: number
    manager_id: string
    region_id: string;
    created_at: string | Date;
    manager?: User
    region?: Region;
}

