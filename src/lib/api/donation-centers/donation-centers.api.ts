import entityApi from '@/lib/entity/api';
import { createEntitySlice } from '@/lib/entity/entity-endpoints';
import { DonationCenter } from '@/lib/schemas/donation-center/donation-center.schema';

const donationCentersApi = entityApi.entitySliceApi['donation-centers'];
export const donationCentersSlice = createEntitySlice<DonationCenter>(donationCentersApi, 'donation-centers');

export const {
    useListQuery: useDonationCentersListQuery,
    useLazyListQuery: useLazyDonationCentersListQuery,
    useReadQuery: useDonationCentersReadQuery,
    useLazyReadQuery: useLazyDonationCentersReadQuery,
    useCreateMutation: useCreateDonationCentersMutation,
    useUpdateMutation: useUpdateDonationCentersMutation,
    useDeleteMutation: useDeleteDonationCentersMutation,
} = donationCentersSlice;