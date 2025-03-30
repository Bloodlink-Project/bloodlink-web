import entityApi from '@/lib/entity/api';
import { createEntitySlice } from '@/lib/entity/entity-endpoints';
import { BloodBankRole } from '@/lib/schemas/role/role.schema';

const bloodBankRolesApi = entityApi.entitySliceApi['bloodbank-roles'];
export const bloodBankSliceApi = createEntitySlice<BloodBankRole>(bloodBankRolesApi, 'bloodbank-roles');

export const {
    useListQuery: useBloodBankRolesListQuery,
    useLazyListQuery: useLazyBloodBankRolesListQuery,
    useReadQuery: useBloodBankRoleReadQuery,
    useLazyReadQuery: useLazyBloodBankRoleReadQuery,
    useCreateMutation: useCreateBloodBankRoleMutation,
    useWholeUpdateMutation: useWholeUpdateBloodBankRoleMutation,
    useUpdateMutation: useUpdateBloodBankRoleMutation,
    useDeleteMutation: useDeleteBloodBankRoleMutation,
} = bloodBankSliceApi;