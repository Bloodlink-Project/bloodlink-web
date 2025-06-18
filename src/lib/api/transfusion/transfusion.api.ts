import entityApi from '@/lib/entity/api';
import { createEntitySlice } from '@/lib/entity/entity-endpoints';
import { Transfusion } from '@/lib/schemas/transfusion/transfusion.schema';


const transfusionApi = entityApi.entitySliceApi['transfusions'];
const transfusionSlice = createEntitySlice<Transfusion>(transfusionApi, 'transfusions');


export const {
    useListQuery: useTransfusionListQuery,
    useLazyListQuery: useLazyTransfusionListQuery,
    useReadQuery: useTransfusionReadQuery,
    useLazyReadQuery: useLazyTransfusionReadQuery,
    useCreateMutation: useCreateTransfusionMutation,
    useBulkCreateMutation: useBulkCreateTransfusionMutation,
    useWholeUpdateMutation: useWholeUpdateTransfusionMutation,
    useUpdateMutation: useUpdateTransfusionMutation,
    useDeleteMutation: useDeleteTransfusionMutation,
} = transfusionSlice;