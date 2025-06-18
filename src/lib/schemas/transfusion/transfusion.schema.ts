import { z } from "zod";
import { Patient, User } from "../user/user.schema";
import { BloodUnit } from "../blood-units/blood-units.schema";
import { Hospital } from "../hospital/hospital.schema";

export const transfusionSchema = z.object({
    id: z.string().optional().nullable().default(null),
    blood_group: z.string().min(1, {
        message: 'Please select blood group',
    }),
    notes: z.string().optional().nullable(),
    patient_id: z.string().min(1, {
        message: 'Please select patient',
    }),
    medical_staff_id: z.string().min(1, {
        message: 'Please select medical staff',
    }),
    hospital_id: z.string().min(1, {
        message: 'Please select hospital',
    }),
    usage_date: z.string({ message: 'Please enter the due date' }).min(1, {
        message: 'Please enter the due date',
    }),
    units: z.array(z.string().min(1, {
        message: 'Please select at least one blood unit',
    })).min(1, {
        message: 'Please select at least one blood unit',
    })
})

export type TransfusionSchema = z.infer<typeof transfusionSchema>;

export interface Transfusion {
    id: string;
    blood_group: string;
    notes?: string | null;
    patient_id: string;
    medical_staff_id: string;
    hospital_id: string;
    usage_date: string | Date;

    patient: Patient
    medical_staff: User;
    hospital: Hospital;

    units: BloodUnit[]

    created_at?: string | Date;
    updated_at?: string | Date;
}
