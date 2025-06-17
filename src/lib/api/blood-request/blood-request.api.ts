import entityApi from '@/lib/entity/api';
import { createEntitySlice } from '@/lib/entity/entity-endpoints';
import { BloodRequest } from '@/lib/schemas/blood-request/blood-request.schema';


const bloodRequestApi = entityApi.entitySliceApi['blood-requests'];
const slice = createEntitySlice<BloodRequest>(bloodRequestApi, 'blood-requests');
export const bloodRequestSlice = slice.injectEndpoints({
    endpoints: (build) => ({
        approve: build.mutation<BloodRequest[], {
            request_id: string;
            tracking_id: string;
            units: string[]
        }>({
            query: (data) => ({
                url: `/blood-requests/${data.request_id}/approve`,
                method: 'POST',
                body: data
            }),
            invalidatesTags: () => [{ type: 'blood-requests', id: 'LIST' }],
        }),
    }),
})



export const {
    useListQuery: useBloodRequestListQuery,
    useLazyListQuery: useLazyBloodRequestListQuery,
    useReadQuery: useBloodRequestReadQuery,
    useLazyReadQuery: useLazyBloodRequestReadQuery,
    useCreateMutation: useCreateBloodRequestMutation,
    useWholeUpdateMutation: useWholeUpdateBloodRequestMutation,
    useUpdateMutation: useUpdateBloodRequestMutation,
    useDeleteMutation: useDeleteBloodRequestMutation,
    useApproveMutation: useApproveBloodRequestMutation,
} = bloodRequestSlice;