export const constants = {
    apiBaseUrl: process.env.NEXT_PUBLIC_API_URL ?? '/api',
    modelBaseUrl: process.env.NEXT_PUBLIC_MODEL_URL ?? '/model',
    accessTokenMaxAge: 1000 * 60 * 60 * 24 * 30,
    refreshTokenMaxAge: 1000 * 60 * 60 * 24 * 30,
};

export const cookieNames = {
    accessToken: 'ACCESS_TOKEN',
    refreshToken: 'REFRESH_TOKEN',
    refresh: 'REFRESH',
    emrSession: 'EMR_SESSION',
};

export const headerNames = {
    pathname: 'x-current-path',
    accessToken: 'x-access-token',
};
