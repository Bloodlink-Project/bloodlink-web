import { constants } from '@/config';
import { EntityStoreConfig } from './api';

export const ENTITY_LIST: EntityStoreConfig[] = [
    {
        entity: 'regions',
        baseUrl: `${constants.apiBaseUrl}`,
    },
    {
        entity: 'hospitals',
        baseUrl: `${constants.apiBaseUrl}`,
        tags: ['hospitals', 'hospital-staff', 'hospital-roles'],
    },
    {
        entity: 'bloodbank-roles',
        baseUrl: `${constants.apiBaseUrl}`,
    },
    {
        entity: 'hospital-roles',
        baseUrl: `${constants.apiBaseUrl}`,
    },
    {
        entity: 'bloodbank-staff',
        baseUrl: `${constants.apiBaseUrl}/bloodbank`,
        tags: ['staff'],
    },
    {
        entity: 'blood-test-types',
        baseUrl: `${constants.apiBaseUrl}`
    },
    {
        entity: 'blood-tests',
        baseUrl: `${constants.apiBaseUrl}`
    },
    {
        entity: 'donation-centers',
        baseUrl: `${constants.apiBaseUrl}`,
    },
    {
        entity: 'donors',
        baseUrl: `${constants.apiBaseUrl}`,
    },
    {
        entity: 'patients',
        baseUrl: `${constants.apiBaseUrl}`,
    },
    {
        entity: 'donations',
        baseUrl: `${constants.apiBaseUrl}`,
    },
    {
        entity: 'donation-movements',
        baseUrl: `${constants.apiBaseUrl}`,
    },
    {
        entity: 'blood-units',
        baseUrl: `${constants.apiBaseUrl}`,
    },
    {
        entity: 'blood-unit-movements',
        baseUrl: `${constants.apiBaseUrl}`,
    },
    {
        entity: 'blood-demand-prediction',
        baseUrl: `${constants.apiBaseUrl}`,
    },
    {
        entity: 'blood-requests',
        baseUrl: `${constants.apiBaseUrl}`,
    },
    {
        entity: 'transfusions',
        baseUrl: `${constants.apiBaseUrl}`,
    }

]