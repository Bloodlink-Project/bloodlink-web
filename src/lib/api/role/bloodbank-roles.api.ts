import entityApi from '@/lib/entity/api';
import { createEntitySlice } from '@/lib/entity/entity-endpoints';
import { BloodBankRole } from '@/lib/schemas/role/role.schema';

const bloodBankRolesApi = entityApi.entitySliceApi['bloodbank-roles'];
const bloodBankSliceApi = createEntitySlice<BloodBankRole>(bloodBankRolesApi, 'bloodbank');

export const {
    useListQuery: useBloodBankRolesListQuery,
    useLazyListQuery: useLazyBloodBankRolesListQuery,
    useReadQuery: useBloodBankRoleReadQuery,
    useLazyReadQuery: useLazyBloodBankRoleReadQuery,
    useCreateMutation: useCreateBloodBankRoleMutation,
    useUpdateMutation: useUpdateBloodBankRoleMutation,
    useDeleteMutation: useDeleteBloodBankRoleMutation,
} = bloodBankSliceApi;