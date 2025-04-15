import entityApi from '@/lib/entity/api';
import { createEntitySlice } from '@/lib/entity/entity-endpoints';
import { User } from '@/lib/schemas/user/user.schema';

const donationCentersApi = entityApi.entitySliceApi['donation-centers'];
export const donationCentersSlice = createEntitySlice<User>(donationCentersApi, 'donation-centers');

export const {
    useListQuery: useDonationCentersListQuery,
    useLazyListQuery: useLazyDonationCentersListQuery,
    useReadQuery: useDonationCentersReadQuery,
    useLazyReadQuery: useLazyDonationCentersReadQuery,
    useCreateMutation: useCreateDonationCentersMutation,
    useUpdateMutation: useUpdateDonationCentersMutation,
    useDeleteMutation: useDeleteDonationCentersMutation,
} = donationCentersSlice;