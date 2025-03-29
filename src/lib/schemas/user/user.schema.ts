import { Hospital } from "../hospital/hospital.schema";

export enum AccountType {
    Bloodbank = "Bloodbank",
    Hospital = 'Hospital',
    Donor = 'Donor'
};
export interface User {
    id: number;
    email: string;
    first_name: string;
    last_name: string;
    is_active: boolean;
    is_superuser: boolean;
    phone_number?: string
    created_at: Date | string
    hospital?: Hospital
}