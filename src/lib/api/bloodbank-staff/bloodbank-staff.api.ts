import entityApi from '@/lib/entity/api';
import { createEntitySlice } from '@/lib/entity/entity-endpoints';
import { BloodBankStaff } from '@/lib/schemas/user/user.schema';

const bloodBankStaffApi = entityApi.entitySliceApi['bloodbank-staff'];
export const bloodBankStaffSlice = createEntitySlice<BloodBankStaff>(bloodBankStaffApi, 'staff');

export const {
    useListQuery: useBloodBankStaffListQuery,
    useLazyListQuery: useLazyBloodBankStaffListQuery,
    useReadQuery: useBloodBankStaffReadQuery,
    useLazyReadQuery: useLazyBloodBankStaffReadQuery,
    useCreateMutation: useCreateBloodBankStaffMutation,
    useWholeUpdateMutation: useWholeUpdateBloodBankStaffMutation,
    useUpdateMutation: useUpdateBloodBankStaffMutation,
    useDeleteMutation: useDeleteBloodBankStaffMutation,
} = bloodBankStaffSlice;