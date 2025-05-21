import entityApi from '@/lib/entity/api';
import { createEntitySlice } from '@/lib/entity/entity-endpoints';
import { Region } from '@/lib/schemas/region/region.schema';


const regionApi = entityApi.entitySliceApi['regions'];
const regionSlice = createEntitySlice<Region>(regionApi, 'regions');


export const {
    useListQuery: useRegionListQuery,
    useLazyListQuery: useLazyRegionListQuery,
    useReadQuery: useRegionReadQuery,
    useLazyReadQuery: useLazyRegionReadQuery,
    useCreateMutation: useCreateRegionMutation,
    useBulkCreateMutation: useBulkCreateRegionMutation,
    useWholeUpdateMutation: useWholeUpdateRegionMutation,
    useUpdateMutation: useUpdateRegionMutation,
    useDeleteMutation: useDeleteRegionMutation,
} = regionSlice;