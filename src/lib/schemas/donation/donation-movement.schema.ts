import { MovementStatus, OwningEntityType } from '@/lib/schemas/common/types';
import { z } from 'zod';


export const donationMovementSchema = z.object({
    id: z.string().optional().nullable().default(null),
    from_type: z.string().min(1, {
        message: 'Please select source type',
    }),
    from_collection_center_id: z.string({
        message: 'Please specify collection center',
    }).optional().nullable(),
    from_bloodbank_id: z.string({
        message: 'Please specify blood bank',
    }).optional().nullable(),

    to_type: z.string().min(1, {
        message: 'Please select destination type',
    }),
    to_collection_center_id: z.string({
        message: 'Please specify collection center',
    }).optional().nullable(),
    to_bloodbank_id: z.string({
        message: 'Please specify blood bank',
    }).optional().nullable(),
    to_hospital_id: z.string({
        message: 'Please specify hospital',
    }).optional().nullable(),

    requested_by_id: z.string({
        message: 'Please specify request initiator',
    }),

    tracking_id: z.string({
        message: 'Please specify tracking ID',
    }).optional().nullable(),

    donation_id: z.string({
        message: 'Please specify donation',
    }),

    status: z.string().optional().nullable(),
    notes: z.string().optional().nullable(),

})
export type DonationSchema = z.infer<typeof donationMovementSchema>;


export interface DonationMovement {
    tracking_id: string;
    from_type: OwningEntityType;
    from_collection_center_id?: string;
    from_bloodbank_id?: string;
    to_type: OwningEntityType;
    to_collection_center_id?: string;
    to_bloodbank_id?: string;
    to_hospital_id?: string;
    status: MovementStatus;
    requested_by_id: string;
    requested_by_name?: string;
    sender_confirmed: boolean;
    sender_confirmed_at?: string;
    sender_confirmed_by_id?: string;
    sender_confirmed_by_name?: string;
    carrier_confirmed_pickup: boolean;
    carrier_confirmed_pickup_at?: string;
    carrier_confirmed_delivery: boolean;
    carrier_confirmed_delivery_at?: string;
    carrier_id?: string;
    carrier_name?: string;
    receiver_confirmed: boolean;
    receiver_confirmed_at?: string;
    receiver_confirmed_by_id?: string;
    receiver_confirmed_by_name?: string;
    notes?: string;
    created_at?: string;
    completed_at?: string;
    from_name?: string;
    to_name?: string;
}