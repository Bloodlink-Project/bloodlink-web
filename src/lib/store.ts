import { configureStore } from '@reduxjs/toolkit';
import entityApi from './entity/api';
import authReducer from './state/auth/slice';
import { authApi } from './api/auth/auth';

const { reducers, middleware } = entityApi;

export const makeStore = () => configureStore({
    reducer: {
        auth: authReducer,
        [authApi.reducerPath]: authApi.reducer,
        ...reducers,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(
            ...middleware,
            authApi.middleware
        ),
});

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];