import { z } from "zod";
import { Donation } from "../donation/donation.schema";
import { Region } from "../region/region.schema";
import { Hospital } from "../hospital/hospital.schema";
import { BloodUnitStatus, ComponentType } from "../common/types";
import { BloodUnitMovement } from "./blood-unit-movement.schema";
import { BloodResponse } from "../blood-request/blood-request.schema";


export const bloodUnitSchema = z.object({
    id: z.string().optional().nullable().default(null),
    donation_id: z.string().uuid({ message: 'Invalid donation' }),
    quantity: z.number({
        message: 'Please enter quantity of blood (in ml)',
    }).int({
        message: 'Please enter quantity of blood (in ml)',
    }).min(1, {
        message: 'Please enter quantity of blood (in ml)',
    }),
    current_location_type: z.string().nullable().optional(),
    current_bloodbank_id: z.string().uuid({ message: 'Invalid current region' }).nullable().optional(),
    current_hospital_id: z.string().uuid({ message: 'Invalid current collection center' }).nullable().optional(),
    expiry_date: z.string({ message: 'Please enter the due date' }).min(1, {
        message: 'Please enter the due date',
    }),
    component_type: z.string({ message: 'Please enter the component type' }).min(1, {
        message: 'Please enter the component type',
    }),
});

export type BloodUnitSchema = z.infer<typeof bloodUnitSchema>;



export interface BloodUnit {
    id: string;
    donation_id: string;
    quantity: number;
    current_location_type?: string | null;
    created_at: string | Date;
    donation?: Donation;
    current_bloodbank_id?: string | null;
    current_hospital_id?: string | null;
    current_bloodbank?: Region
    current_hospital?: Hospital;
    expiry_date: string | Date;
    component_type: ComponentType
    status: BloodUnitStatus
    movements: BloodUnitMovement[];
    response: BloodResponse
}