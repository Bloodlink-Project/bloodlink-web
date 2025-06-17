import { Hospital } from "../hospital/hospital.schema";
import { BloodBankRole, HospitalRole } from "../role/role.schema";
import { BloodGroup } from "../common/types";
import { Region } from "../region/region.schema";
import { DonationCenter } from "../donation-center/donation-center.schema";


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
    collection_center?: DonationCenter
    region?: Region
}


export interface Donor extends User {
    blood_group: BloodGroup;
    last_donation_date?: Date | string;
    is_eligible: boolean;
}

export interface BloodBankStaff extends User {
    region?: Region;
    collection_center?: DonationCenter
}


export interface Patient {
    id: string;
    first_name?: string
    last_name?: string
    date_of_birth?: Date | string
    gender?: string
    phone_number?: string
    emr_id?: string
    hospital_id?: string
    hospital?: Hospital
    transfusions?: any[]
    user_info?: Donor
}