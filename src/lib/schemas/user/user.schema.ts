import { Hospital } from "../hospital/hospital.schema";
import { BloodBankRole, HospitalRole } from "../role/role.schema";
import { BloodGroup } from "../common/types";


export interface User {
    id: string;
    email: string;
    first_name: string;
    last_name: string;
    is_active: boolean;
    is_superuser: boolean;
    phone_number?: string
    created_at: Date | string
    hospital?: Hospital
    role?: HospitalRole | BloodBankRole
}


export interface Donor extends User {
    blood_group: BloodGroup;
    last_donation_date?: Date | string;
    is_eligible: boolean;
}
