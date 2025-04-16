import entityApi from '@/lib/entity/api';
import { createEntitySlice } from '@/lib/entity/entity-endpoints';
import { User } from '@/lib/schemas/user/user.schema';

const bloodTestTypeApi = entityApi.entitySliceApi['blood-test-types'];
export const bloodTestTypeSlice = createEntitySlice<User>(bloodTestTypeApi, 'blood-test-types');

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