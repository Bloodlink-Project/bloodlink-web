import entityApi from '@/lib/entity/api';
import { createEntitySlice } from '@/lib/entity/entity-endpoints';
import { BloodRequest } from '@/lib/schemas/blood-request/blood-request.schema';


const bloodRequestApi = entityApi.entitySliceApi['blood-requests'];
export const bloodRequestSlice = createEntitySlice<BloodRequest>(bloodRequestApi, 'blood-requests');

export const {
    useListQuery: useBloodRequestListQuery,
    useLazyListQuery: useLazyBloodRequestListQuery,
    useReadQuery: useBloodRequestReadQuery,
    useLazyReadQuery: useLazyBloodRequestReadQuery,
    useCreateMutation: useCreateBloodRequestMutation,
    useWholeUpdateMutation: useWholeUpdateBloodRequestMutation,
    useUpdateMutation: useUpdateBloodRequestMutation,
    useDeleteMutation: useDeleteBloodRequestMutation,
} = bloodRequestSlice;