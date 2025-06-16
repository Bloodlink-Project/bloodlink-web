import { MovementStatus, OwningEntityType } from '@/lib/schemas/common/types';
import { z } from 'zod';
import { Region } from '../region/region.schema';
import { User } from '../user/user.schema';
import { BloodUnit } from './blood-units.schema';
import { Hospital } from '../hospital/hospital.schema';

export const bloodUnitMovementSchema = z.object({
  id: z.string().optional().nullable().default(null),
  from_type: z.string().min(1, {
    message: 'Please select source type',
  }),
  from_hospital_id: z
    .string({
      message: 'Please specify hospital',
    })
    .optional()
    .nullable(),
  from_bloodbank_id: z
    .string({
      message: 'Please specify blood bank',
    })
    .optional()
    .nullable(),

  to_type: z.string().min(1, {
    message: 'Please select destination type',
  }),
  to_hospital_id: z
    .string({
      message: 'Please specify hospital',
    })
    .optional()
    .nullable(),
  to_bloodbank_id: z
    .string({
      message: 'Please specify blood bank',
    })
    .optional()
    .nullable(),

  requested_by_id: z.string({
    message: 'Please specify request initiator',
  }),

  tracking_id: z
    .string({
      message: 'Please specify tracking ID',
    })
    .optional()
    .nullable(),

  blood_unit_id: z.string({
    message: 'Please specify blood unit',
  }),

  status: z.string().optional().nullable(),
  notes: z.string().optional().nullable(),
});
export type BloodUnitMovementSchema = z.infer<typeof bloodUnitMovementSchema>;

export interface BloodUnitMovement {
  id: string;
  tracking_id: string;
  blood_unit_id: string;
  from_type: OwningEntityType;
  from_hospital_id?: string;
  from_bloodbank_id?: string;
  to_type: OwningEntityType;
  to_hospital_id?: string;
  to_bloodbank_id?: string;
  status: MovementStatus;

  requested_by_id: string;
  requested_by: User;

  sender_confirmed: boolean;
  sender_confirmed_at?: string;
  sender_confirmed_by_id?: string;
  sender_confirmed_by?: User;

  carrier_confirmed_pickup: boolean;
  carrier_confirmed_pickup_at?: string;
  carrier_confirmed_delivery: boolean;
  carrier_confirmed_delivery_at?: string;
  carrier_id?: string;
  carrier?: User;

  receiver_confirmed: boolean;
  receiver_confirmed_at?: string;
  receiver_confirmed_by_id?: string;
  receiver_confirmed_by?: User;
  receiver_hospital_confirmed_by?: User;

  notes?: string;
  created_at?: string;
  completed_at?: string;

  from_hospital?: Hospital;
  from_bloodbank?: Region;
  to_hospital?: Hospital;
  to_bloodbank?: Region;
  unit?: BloodUnit;
}
