import entityApi from '@/lib/entity/api';
import { createEntitySlice, EntityCollection } from '@/lib/entity/entity-endpoints';
import { CollectionQuery } from '@/lib/entity/query';
import { BloodUnitMovement } from '@/lib/schemas/blood-units/blood-unit-movement.schema';

const bloodUnitMovementApi = entityApi.entitySliceApi['blood-unit-movements'];
const slice = createEntitySlice<BloodUnitMovement>(bloodUnitMovementApi, 'blood-unit-movements');

export const bloodUnitMovementSlice = slice.injectEndpoints({
    endpoints: (build) => ({
        listUniqueTrackingIds: build.query<EntityCollection<BloodUnitMovement>, CollectionQuery | undefined>({
            query: (query) => {
                let q = '';
                if (query) {
                    const queryString = new URLSearchParams(query as Record<string, string>).toString();
                    q = `?${queryString}`;
                }
                return {
                    url: `blood-unit-movements/tracking/unique-ids${q}`,
                    method: 'GET',
                };

            },
        }),

        assignCarrier: build.mutation<void, { trackingId: string, carrierId: string }>({
            query: ({ trackingId, carrierId }) => ({
                url: `blood-unit-movements/assign-carrier/${trackingId}`,
                method: 'POST',
                body: { carrier_id: carrierId },
            }),
            invalidatesTags: () => [{ type: 'blood-unit-movements', id: 'LIST' }],
        }),

        senderConfirmation: build.mutation<void, { trackingId: string }>({
            query: ({ trackingId }) => ({
                url: `blood-unit-movements/sender-confirmation/${trackingId}`,
                method: 'POST',
            }),
            invalidatesTags: () => [{ type: 'blood-unit-movements', id: 'LIST' }],
        }),

        pickupConfirmation: build.mutation<void, { trackingId: string }>({
            query: ({ trackingId }) => ({
                url: `blood-unit-movements/pickup-confirmation/${trackingId}`,
                method: 'POST',
            }),
            invalidatesTags: () => [{ type: 'blood-unit-movements', id: 'LIST' }],
        }),

        deliveryConfirmation: build.mutation<void, { trackingId: string }>({
            query: ({ trackingId }) => ({
                url: `blood-unit-movements/delivery-confirmation/${trackingId}`,
                method: 'POST',
            }),
            invalidatesTags: () => [{ type: 'blood-unit-movements', id: 'LIST' }],
        }),

        receiverConfirmation: build.mutation<void, { trackingId: string }>({
            query: ({ trackingId }) => ({
                url: `blood-unit-movements/receiver-confirmation/${trackingId}`,
                method: 'POST',
            }),
            invalidatesTags: () => [{ type: 'blood-unit-movements', id: 'LIST' }],
        }),

        cancelMovement: build.mutation<void, { trackingId: string }>({
            query: ({ trackingId }) => ({
                url: `blood-unit-movements/cancel/${trackingId}`,
                method: 'POST',
            }),
            invalidatesTags: () => [{ type: 'blood-unit-movements', id: 'LIST' }],
        }),
    })
})

export const {
    useListQuery: useBloodUnitMovementListQuery,
    useLazyListQuery: useLazyBloodUnitMovementListQuery,
    useReadQuery: useBloodUnitMovementReadQuery,
    useLazyReadQuery: useLazyBloodUnitMovementReadQuery,
    useCreateMutation: useCreateBloodUnitMovementMutation,
    useUpdateMutation: useUpdateBloodUnitMovementMutation,
    useDeleteMutation: useDeleteBloodUnitMovementMutation,
    useAssignCarrierMutation,
    useListUniqueTrackingIdsQuery,
    useSenderConfirmationMutation,
    usePickupConfirmationMutation,
    useDeliveryConfirmationMutation,
    useReceiverConfirmationMutation,
    useCancelMovementMutation,
} = bloodUnitMovementSlice;