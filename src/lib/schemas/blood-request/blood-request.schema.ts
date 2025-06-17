import { z } from "zod";
import { BloodGroup, BloodRequestPriority, BloodRequestStatus, ComponentType } from "../common/types";
import { BloodUnit } from "../blood-units/blood-units.schema";
import { Hospital } from "../hospital/hospital.schema";

export const bloodRequestItemSchema = z.object({
    blood_group: z.string({ message: 'Please enter the blood group' }).min(1, {
        message: 'Please enter the blood group',
    }),
    component_type: z.string({ message: 'Please enter the component type' }).min(1, {
        message: 'Please enter the component type',
    }),
    quantity: z.number({ message: 'Please enter the number of units' }).min(1, {
        message: 'Please enter the number of units',
    }),
    priority: z.string({
        message: 'Please select a priority',
    }).default(BloodRequestPriority.MEDIUM),
})

export const bloodRequestSchema = z.object({
    id: z.string().optional().nullable().default(null),
    due_date: z.string({ message: 'Please enter the due date' }).min(1, {
        message: 'Please enter the due date',
    }),
    items: z.array(bloodRequestItemSchema).min(1, {
        message: 'Please add at least one blood request item',
    }),
    hospital_id: z.string({ message: 'Please select a hospital' }).optional(),
    remark: z.string().optional(),
})
export type BloodRequestSchema = z.infer<typeof bloodRequestSchema>;

export interface BloodRequest {
    id: string;
    hospital_id: string;
    status?: BloodRequestStatus;
    notes?: string | null;
    rejectedReason?: string | null;
    due_date: string;

    // Relations
    hospital?: Hospital;
    items?: BloodRequestItem[];
    response?: BloodResponse[];
    created_at?: Date;
    updated_at?: Date;
}

export interface BloodRequestItem {
    id: string;
    requestId: string;
    blood_group: BloodGroup;
    component_type: ComponentType;
    quantity: number;
    priority: BloodRequestPriority;
    created_at?: Date;
    updated_at?: Date;

    request?: BloodRequest;
}

export interface BloodResponse {
    id: string;
    request_id: string;
    tracking_id: string;

    request?: BloodRequest;
    units?: BloodUnit[];
}