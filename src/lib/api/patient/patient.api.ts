import entityApi from '@/lib/entity/api';
import { createEntitySlice } from '@/lib/entity/entity-endpoints';
import { Patient } from '@/lib/schemas/user/user.schema';

const patientApi = entityApi.entitySliceApi['patients'];
const patientSlice = createEntitySlice<Patient>(patientApi, 'patients');


export const {
    useListQuery: usePatientListQuery,
    useLazyListQuery: useLazyPatientListQuery,
    useReadQuery: usePatientReadQuery,
    useLazyReadQuery: useLazyPatientReadQuery,
    useCreateMutation: useCreatePatientMutation,
    useBulkCreateMutation: useBulkCreatePatientMutation,
    useWholeUpdateMutation: useWholeUpdatePatientMutation,
    useUpdateMutation: useUpdatePatientMutation,
    useDeleteMutation: useDeletePatientMutation,
} = patientSlice;