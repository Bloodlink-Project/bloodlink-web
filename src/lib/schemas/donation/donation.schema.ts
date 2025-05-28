import { z } from "zod";
import { Donor } from "../user/user.schema";
import { DonationCenter } from "../donation-center/donation-center.schema";
import { OwningEntityType } from "../common/types";
import { BloodTest } from "../blood-tests/blood-tests.schema";
import { DonationMovement } from "./donation-movement.schema";
import { Region } from "../region/region.schema";


export const donationSchema = z.object({
    id: z.string().optional().nullable().default(null),
    blood_group: z.string().min(1, {
        message: 'Please select blood group',
    }),
    quantity: z.number({
        message: 'Please enter quantity of blood (in ml)',
    }).int({
        message: 'Please enter quantity of blood (in ml)',
    }).min(1, {
        message: 'Please enter quantity of blood (in ml)',
    }),
    collection_date: z.string().min(1, { message: 'Please provide collection date' }),
    donor_id: z.string().uuid({ message: 'Invalid donor ID' }),
    collection_center_id: z.string().uuid({ message: 'Invalid collection center ID' }).nullable().optional(),
    current_location_type: z.string().nullable().optional(),
    current_collection_center_id: z.string().uuid({ message: 'Invalid current collection center ID' }).nullable().optional(),
    current_bloodbank_id: z.string().uuid({ message: 'Invalid current bloodbank ID' }).nullable().optional(),
})
export type DonationSchema = z.infer<typeof donationSchema>;


export interface Donation {
    id: string;
    blood_group: string;
    quantity: number;
    collection_date: string | Date;
    donor_id: string;
    collection_center_id: string | null;
    current_location_type: OwningEntityType | null;
    current_collection_center_id?: string | null;
    current_bloodbank_id?: string | null;
    created_at: string | Date;
    donor?: Donor
    collection_center?: DonationCenter
    blood_tests?: BloodTest[]
    units?: any[]
    movements?: DonationMovement[]
    current_bloodbank?: Region;
    current_collection_center?: DonationCenter;
}

