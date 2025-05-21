import entityApi from '@/lib/entity/api';
import { createEntitySlice } from '@/lib/entity/entity-endpoints';
import { Donation } from '@/lib/schemas/donation/donation.schema';

const donationApi = entityApi.entitySliceApi['donations'];
export const donationSlice = createEntitySlice<Donation>(donationApi, 'donations');

export const {
    useListQuery: useDonationListQuery,
    useLazyListQuery: useLazyDonationListQuery,
    useReadQuery: useDonationReadQuery,
    useLazyReadQuery: useLazyDonationReadQuery,
    useCreateMutation: useCreateDonationMutation,
    useUpdateMutation: useUpdateDonationMutation,
    useDeleteMutation: useDeleteDonationMutation,
} = donationSlice;