import entityApi from '@/lib/entity/api';
import { createEntitySlice } from '@/lib/entity/entity-endpoints';
import { Donor } from '@/lib/schemas/user/user.schema';

const donorApi = entityApi.entitySliceApi['donors'];
export const donorSlice = createEntitySlice<Donor>(donorApi, 'donors');

export const {
    useListQuery: useDonorListQuery,
    useLazyListQuery: useLazyDonorListQuery,
    useReadQuery: useDonorReadQuery,
    useLazyReadQuery: useLazyDonorReadQuery,
    useCreateMutation: useCreateDonorMutation,
    useWholeUpdateMutation: useWholeUpdateDonorMutation,
    useUpdateMutation: useUpdateDonorMutation,
    useDeleteMutation: useDeleteDonorMutation,
} = donorSlice; 