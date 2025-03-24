export enum AccountType {
    Bloodbank = "Bloodbank",
    Hospital = 'Hospital',
    Donor = 'Donor'
};
export interface User {
    id: number;
    email: string;
    name: string;
    is_active: boolean;
    is_superuser: boolean;
    user_token: string;
    created_at: Date | string
}