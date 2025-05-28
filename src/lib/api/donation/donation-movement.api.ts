import entityApi from '@/lib/entity/api';
import { createEntitySlice, EntityCollection } from '@/lib/entity/entity-endpoints';
import { CollectionQuery } from '@/lib/entity/query';
import { DonationMovement } from '@/lib/schemas/donation/donation-movement.schema';

const donationMovementApi = entityApi.entitySliceApi['donation-movements'];
const slice = createEntitySlice<DonationMovement>(donationMovementApi, 'donation-movements');

export const donationMovementSlice = slice.injectEndpoints({
    endpoints: (build) => ({
        listUniqueTrackingIds: build.query<EntityCollection<DonationMovement>, CollectionQuery | undefined>({
            query: (query) => {
                let q = '';
                if (query) {
                    const queryString = new URLSearchParams(query as Record<string, string>).toString();
                    q = `?${queryString}`;
                }
                console.log('Donation Movement List Unique Tracking IDs Query:', q);
                return {
                    url: `donation-movements/tracking/unique-ids${q}`,
                    method: 'GET',
                };

            },
        }),

        assignCarrier: build.mutation<void, { trackingId: string, carrierId: string }>({
            query: ({ trackingId, carrierId }) => ({
                url: `donation-movements/assign-carrier/${trackingId}`,
                method: 'POST',
                body: { carrier_id: carrierId },
            }),
            invalidatesTags: () => [{ type: 'donation-movements', id: 'LIST' }],
        }),

        senderConfirmation: build.mutation<void, { trackingId: string }>({
            query: ({ trackingId }) => ({
                url: `donation-movements/sender-confirmation/${trackingId}`,
                method: 'POST',
            }),
            invalidatesTags: () => [{ type: 'donation-movements', id: 'LIST' }],
        }),

        pickupConfirmation: build.mutation<void, { trackingId: string }>({
            query: ({ trackingId }) => ({
                url: `donation-movements/pickup-confirmation/${trackingId}`,
                method: 'POST',
            }),
            invalidatesTags: () => [{ type: 'donation-movements', id: 'LIST' }],
        }),

        deliveryConfirmation: build.mutation<void, { trackingId: string }>({
            query: ({ trackingId }) => ({
                url: `donation-movements/delivery-confirmation/${trackingId}`,
                method: 'POST',
            }),
            invalidatesTags: () => [{ type: 'donation-movements', id: 'LIST' }],
        }),

        receiverConfirmation: build.mutation<void, { trackingId: string }>({
            query: ({ trackingId }) => ({
                url: `donation-movements/receiver-confirmation/${trackingId}`,
                method: 'POST',
            }),
            invalidatesTags: () => [{ type: 'donation-movements', id: 'LIST' }],
        }),

        cancelMovement: build.mutation<void, { trackingId: string }>({
            query: ({ trackingId }) => ({
                url: `donation-movements/cancel/${trackingId}`,
                method: 'POST',
            }),
            invalidatesTags: () => [{ type: 'donation-movements', id: 'LIST' }],
        }),
    })
})

export const {
    useListQuery: useDonationMovementListQuery,
    useLazyListQuery: useLazyDonationMovementListQuery,
    useReadQuery: useDonationMovementReadQuery,
    useLazyReadQuery: useLazyDonationMovementReadQuery,
    useCreateMutation: useCreateDonationMovementMutation,
    useUpdateMutation: useUpdateDonationMovementMutation,
    useDeleteMutation: useDeleteDonationMovementMutation,
    useAssignCarrierMutation,
    useListUniqueTrackingIdsQuery,
    useSenderConfirmationMutation,
    usePickupConfirmationMutation,
    useDeliveryConfirmationMutation,
    useReceiverConfirmationMutation,
    useCancelMovementMutation,
} = donationMovementSlice;