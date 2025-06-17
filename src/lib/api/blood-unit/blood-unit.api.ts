import entityApi from '@/lib/entity/api';
import { createEntitySlice } from '@/lib/entity/entity-endpoints';
import { BloodUnit } from '@/lib/schemas/blood-units/blood-units.schema';


const bloodUnitApi = entityApi.entitySliceApi['blood-units'];
export const bloodUnitSlice = createEntitySlice<BloodUnit>(bloodUnitApi, 'blood-units');

export const {
    useListQuery: useBloodUnitListQuery,
    useLazyListQuery: useLazyBloodUnitListQuery,
    useReadQuery: useBloodUnitReadQuery,
    useLazyReadQuery: useLazyBloodUnitReadQuery,
    useCreateMutation: useCreateBloodUnitMutation,
    useWholeUpdateMutation: useWholeUpdateBloodUnitMutation,
    useUpdateMutation: useUpdateBloodUnitMutation,
    useDeleteMutation: useDeleteBloodUnitMutation,
} = bloodUnitSlice;