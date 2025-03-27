import { HospitalAccountStatus } from "@/lib/schemas/hospital/hospital.schema";

export const statusColors = {
    [HospitalAccountStatus.Verified]: 'green',
    [HospitalAccountStatus.Pending]: 'yellow',
    [HospitalAccountStatus.Rejected]: 'red',
}