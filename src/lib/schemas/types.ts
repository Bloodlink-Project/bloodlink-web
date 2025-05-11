export interface FHIRPatientResource {
    meta: {
        lastUpdated: string;
    };
    resourceType: 'Bundle';
    type: 'collection';
    total: number;
    link: {
        relation: string;
        url: string;
    }[];
    entry: {
        fullUrl: string;
        resource: {
            id: string;
            meta: {
                versionId: string;
                lastUpdated: string;
            };
            resourceType: 'Patient';
            text: {
                status: string;
                div: string;
            };
            identifier: {
                use: string;
                type: {
                    coding: {
                        system: string;
                        code: string;
                    }[];
                };
                system: string;
                value: string;
            }[];
            active: boolean;
            name: {
                use: string;
                family: string;
                given: string[];
                prefix?: string[];
            }[];
            telecom: {
                system: 'phone' | 'email';
                value: string;
                use: 'home' | 'work' | 'mobile';
            }[];
            gender: 'male' | 'female' | 'other' | 'unknown';
            birthDate: string;
            address: {
                line: string[];
                city: string;
                state: string;
                postalCode: string;
                country: string;
            }[];
        };
    }[];
};