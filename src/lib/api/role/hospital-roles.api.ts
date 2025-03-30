import entityApi from '@/lib/entity/api';
import { createEntitySlice } from '@/lib/entity/entity-endpoints';
import { HospitalRole } from '@/lib/schemas/role/role.schema';

const hospitalRolesApi = entityApi.entitySliceApi['hospital-roles'];
const hospitalSliceApi = createEntitySlice<HospitalRole>(hospitalRolesApi, 'hospital-roles');

export const {
    useReadQuery: useHospitalRoleReadQuery,
    useLazyReadQuery: useLazyHospitalRoleReadQuery,
    useCreateMutation: useCreateHospitalRoleMutation,
    useUpdateMutation: useUpdateHospitalRoleMutation,
    useDeleteMutation: useDeleteHospitalRoleMutation,
} = hospitalSliceApi;