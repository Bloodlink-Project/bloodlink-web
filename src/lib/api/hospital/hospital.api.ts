import entityApi from "@/lib/entity/api";
import { createEntitySlice } from "@/lib/entity/entity-endpoints";
import { Hospital, HospitalAccountStatus } from "@/lib/schemas/hospital/hospital.schema";
import { User } from "@/lib/schemas/user/user.schema";

const hospitalApi = entityApi.entitySliceApi["hospitals"];

const slice =
    createEntitySlice<Hospital>(hospitalApi, "hospitals");

export const hospitalSliceApi = slice.injectEndpoints({
    endpoints: (builder) => ({
        getHospitalContactPerson: builder.query<User, { hospitalId: string }>({
            query: (data) => `/hospitals/${data?.hospitalId}/contact`,
        }),

        approveHospital: builder.mutation<Hospital, { hospitalId: string }>({
            query: (data) => ({
                url: `/hospitals/${data?.hospitalId}`,
                method: "PATCH",
                body: {
                    status: HospitalAccountStatus.Verified
                }
            }),
            invalidatesTags: (result, error, { hospitalId }) => [
                { type: 'hospitals' as any, id: hospitalId },
                { type: 'hospitals' as any, id: 'LIST' },
            ],
        }),

        rejectHospital: builder.mutation<Hospital, { hospitalId: string }>({
            query: (data) => ({
                url: `/hospitals/${data?.hospitalId}`,
                method: "PATCH",
                body: {
                    status: HospitalAccountStatus.Rejected
                }
            }),
            invalidatesTags: (result, error, { hospitalId }) => [
                { type: 'hospitals' as any, id: hospitalId },
                { type: 'hospitals' as any, id: 'LIST' },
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
    useGetHospitalContactPersonQuery
} = hospitalSliceApi;
