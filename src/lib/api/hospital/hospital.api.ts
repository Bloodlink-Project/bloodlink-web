// import { Department } from "@/models/department/department.model";

import entityApi from "@/lib/entity/api";
import { createEntitySlice, EntitySliceApi } from "@/lib/entity/entity-endpoints";


const hospitalApi = entityApi.entitySliceApi["hospitals"];

export let hospitalSliceApi: typeof EntitySliceApi =
    createEntitySlice<any>(hospitalApi, "hospitals");

hospitalSliceApi = hospitalSliceApi.injectEndpoints({
    endpoints: (builder) => ({
        approveHospital: builder.mutation<any, { hospitalId: string }>({
            query: (data) => ({
                url: `/hospitals/${data?.hospitalId}/approve`,
                method: "PUT",
            }),
            invalidatesTags: (result, error, { hospitalId }) => [
                { type: 'hospitals', id: hospitalId },
            ],
        }),
    })
});

export const {
    useListQuery,
    useListByIdQuery,
    useLazyListQuery,
    useLazyListByIdQuery,
    useReadQuery,
    useLazyReadQuery,
    useCreateMutation,
    useUpdateMutation,
    useDeleteMutation,
    useApproveHospitalMutation,
    useRejectHospitalMutation,
} = hospitalSliceApi;
