import entityApi from '@/lib/entity/api';
import { createEntitySlice } from '@/lib/entity/entity-endpoints';
import { Prediction } from '@/lib/schemas/prediction/prediction.schema';

const predictionApi = entityApi.entitySliceApi['blood-demand-prediction'];
const slice = createEntitySlice<Prediction & { id: string }>(predictionApi, 'blood-demand-prediction');

const predictionSlice = slice.injectEndpoints({
    endpoints: (build) => ({
        getByHospitalId: build.query<Prediction[], { hospitalId: string }>({
            query: ({ hospitalId }) => {
                return {
                    url: `blood-demand-prediction/hospital/${hospitalId}`,
                    method: 'GET',
                };
            },
        }),
    })
})


export const {
    useListQuery: usePredictionListQuery,
    useLazyListQuery: useLazyPredictionListQuery,
    useCreateMutation: useCreatePredictionMutation,
    useGetByHospitalIdQuery: useGetPredictionByHospitalIdQuery,
    useLazyGetByHospitalIdQuery: useLazyGetPredictionByHospitalIdQuery,
} = predictionSlice;