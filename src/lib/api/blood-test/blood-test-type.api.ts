import entityApi from '@/lib/entity/api';
import { createEntitySlice } from '@/lib/entity/entity-endpoints';
import { BloodTestType } from '@/lib/schemas/blood-tests/blood-tests.schema';

const bloodTestTypeApi = entityApi.entitySliceApi['blood-test-types'];
export const bloodTestTypeSlice = createEntitySlice<BloodTestType>(bloodTestTypeApi, 'blood-test-types');

export const {
    useListQuery: useBloodTestTypeListQuery,
    useLazyListQuery: useLazyBloodTestTypeListQuery,
    useReadQuery: useBloodTestTypeReadQuery,
    useLazyReadQuery: useLazyBloodTestTypeReadQuery,
    useCreateMutation: useCreateBloodTestTypeMutation,
    useWholeUpdateMutation: useWholeUpdateBloodTestTypeMutation,
    useUpdateMutation: useUpdateBloodTestTypeMutation,
    useDeleteMutation: useDeleteBloodTestTypeMutation,
} = bloodTestTypeSlice;