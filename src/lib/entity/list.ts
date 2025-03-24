import { constants } from '@/config';
import { EntityStoreConfig } from './api';

export const ENTITY_LIST: EntityStoreConfig[] = [
    {
        entity: 'hospitals',
        baseUrl: `${constants.apiBaseUrl}`,
    },

]