import entityApi from "@/lib/entity/api";
import { createEntitySlice } from "@/lib/entity/entity-endpoints";
import { Hospital, HospitalAccountStatus } from "@/lib/schemas/hospital/hospital.schema";
import { FHIRPatientResource } from "@/lib/schemas/types";
import { User } from "@/lib/schemas/user/user.schema";

const hospitalApi = entityApi.entitySliceApi["hospitals"];

const slice =
    createEntitySlice<Hospital>(hospitalApi, "hospitals");

export const hospitalSliceApi = slice.injectEndpoints({
    endpoints: (builder) => ({
        getHospitalContactPerson: builder.query<User, { hospitalId: string }>({
            query: (data) => `/hospitals/${data?.hospitalId}/contact`,
        }),

        getHospitalStaff: builder.query<any, { hospitalId: string }>({
            query: (data) => `/hospitals/${data?.hospitalId}/staff`,
            providesTags: (result, error, { hospitalId }) => [
                { type: 'hospital-staff' as any, id: hospitalId },
                { type: 'hospital-staff' as any, id: 'LIST' },
            ],
        }),

        getHospitalUser: builder.query<any, { hospitalId: string, staffId: string }>({
            query: (data) => `/hospitals/${data?.hospitalId}/staff/${data?.staffId}`,
            providesTags: (result, error, { hospitalId }) => [
                { type: 'hospital-staff' as any, id: hospitalId },
                { type: 'hospital-staff' as any, id: 'LIST' },
            ],
        }),

        getHospitalRoles: builder.query<any, { hospitalId: string }>({
            query: (data) => `/hospitals/${data?.hospitalId}/roles`,
            providesTags: (result, error, { hospitalId }) => [
                { type: 'hospital-roles' as any, id: hospitalId },
                { type: 'hospital-roles' as any, id: 'LIST' },
            ],
        }),

        createHospitalStaff: builder.mutation<User, { hospitalId: string, data: Partial<User> }>({
            query: (data) => ({
                url: `/hospitals/${data?.hospitalId}/staff`,
                method: "POST",
                body: data.data
            }),
            invalidatesTags: (result, error, { hospitalId }) => [
                { type: 'hospital-staff' as any, id: hospitalId },
                { type: 'hospital-staff' as any, id: 'LIST' },
            ],
        }),

        updateHospitalStaff: builder.mutation<User, { hospitalId: string, staffId: string, data: Partial<User> }>({
            query: (data) => ({
                url: `/hospitals/${data?.hospitalId}/staff/${data?.staffId}`,
                method: "PATCH",
                body: data.data
            }),
            invalidatesTags: (result, error, { hospitalId }) => [
                { type: 'hospital-staff' as any, id: hospitalId },
                { type: 'hospital-staff' as any, id: 'LIST' },
            ],
        }),

        deleteHospitalStaff: builder.mutation<{ success: boolean; id: string }, { hospitalId: string, staffId: string }>({
            query: (data) => ({
                url: `/hospitals/${data?.hospitalId}/staff/${data?.staffId}`,
                method: "DELETE",
            }),
            invalidatesTags: (result, error, { hospitalId }) => [
                { type: 'hospital-staff' as any, id: hospitalId },
                { type: 'hospital-staff' as any, id: 'LIST' },
            ],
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

        registerFhir: builder.mutation<{ client_id: string }, { hospitalId: string, emrBaseUrl: string }>({
            query: (data) => ({
                url: `/fhir/${data?.hospitalId}/register`,
                method: "POST",
                body: {
                    emr_base_url: data?.emrBaseUrl,
                }
            }),
            invalidatesTags: (result, error, { hospitalId }) => [
                { type: 'hospitals' as any, id: hospitalId },
                { type: 'hospitals' as any, id: 'LIST' },
            ],
        }),

        getFhirToken: builder.mutation<{ client_id: string, url: string, access_token: string, refresh_token: string }, { hospitalId: string, username: string, password: string }>({
            query: (data) => ({
                url: `/fhir/${data?.hospitalId}/token`,
                method: "POST",
                body: {
                    username: data?.username,
                    password: data?.password,
                }
            }),
        }),

        getFhirPatients: builder.query<FHIRPatientResource, { hospitalId: string, accessToken: string }>({
            query: (data) => `/fhir/${data?.hospitalId}/patients?access_token=${data?.accessToken}`,
            providesTags: (result, error, { hospitalId }) => [
                { type: 'hospital-patients' as any, id: hospitalId },
                { type: 'hospital-patients' as any, id: 'LIST' },
            ],
        }),
    })
});

export const {
    useListQuery: useGetHospitalsQuery,
    useLazyListQuery: useLazyGetHospitalsQuery,
    useReadQuery: useReadHospitalQuery,
    useLazyReadQuery: useLazyGetHospitalQuery,
    useCreateMutation: useCreateHospitalMutation,
    useUpdateMutation: useUpdateHospitalMutation,
    useDeleteMutation: useDeleteHospitalMutation,
    useApproveHospitalMutation,
    useRejectHospitalMutation,
    useGetHospitalContactPersonQuery,
    useGetHospitalStaffQuery,
    useGetHospitalUserQuery,
    useGetHospitalRolesQuery,
    useCreateHospitalStaffMutation,
    useUpdateHospitalStaffMutation,
    useDeleteHospitalStaffMutation,
    useRegisterFhirMutation,
    useGetFhirTokenMutation,
    useGetFhirPatientsQuery,
    useLazyGetFhirPatientsQuery,
} = hospitalSliceApi;
