import entityApi from '@/lib/entity/api';
import { createEntitySlice } from '@/lib/entity/entity-endpoints';
import { BloodTest } from '@/lib/schemas/blood-tests/blood-tests.schema';

const bloodTestApi = entityApi.entitySliceApi['blood-tests'];
export const bloodTestSlice = createEntitySlice<BloodTest>(bloodTestApi, 'blood-tests');

export const {
    useListQuery: useBloodTestListQuery,
    useLazyListQuery: useLazyBloodTestListQuery,
    useReadQuery: useBloodTestReadQuery,
    useLazyReadQuery: useLazyBloodTestReadQuery,
    useCreateMutation: useCreateBloodTestMutation,
    useWholeUpdateMutation: useWholeUpdateBloodTestMutation,
    useUpdateMutation: useUpdateBloodTestMutation,
    useDeleteMutation: useDeleteBloodTestMutation,
} = bloodTestSlice;