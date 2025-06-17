import { actions, ActionString, PermissionString, resources, ResourceString } from "./role.schema";

export const hasPermission = (
    permissions: Record<ResourceString, ActionString[]>,
    resource: ResourceString,
    action: ActionString
) => {
    if (permissions['*']) return true;

    if (!permissions[resource]) return false;

    return permissions[resource].includes(action);
}


export const getPermissions = (permissions: Record<ResourceString, ActionString[]>) => {
    return Object.entries(permissions).reduce((acc, [resource, actions]) => {
        actions.forEach((action) => {
            acc.push(`${action}:${resource as ResourceString}`);
        });
        return acc;
    }, [] as PermissionString[]);
};


export const getAllPermissionsMap = () => {
    const permissionsMap: Record<string, string[]> = {};
    resources.forEach((resource) => {
        permissionsMap[resource] = ['write', 'read', 'delete'];
    });
    return permissionsMap;
}


export const getAllPermissionsMapAsBoolean = () => {
    const permissionsMap: Record<string, boolean> = {};
    resources.forEach((resource) => {
        permissionsMap[resource] = true;
    });
    return permissionsMap;
}


export const getUserPermissionsMapAsBoolean = (
    permissions: Record<string, string[]>
) => {
    const permissionsMap: Record<string, boolean> = {};
    resources.forEach((resource) => {
        actions.forEach((action) => {
            if (!permissions[resource]) {
                permissionsMap[`${resource}:${action}`] = false;
                return;
            }
            if (!permissions[resource].includes(action)) {
                permissionsMap[`${resource}:${action}`] = false;
                return;
            }
            permissionsMap[`${resource}:${action}`] = true;
        });
    });
    return permissionsMap;
}


export const convertToHumanReadable = (resource: string, action: string) => {
    const resourceMap = {
        blood_requests: 'Blood Requests',
        blood_units: 'Blood Units',
        blood_test_types: 'Blood Test Types',
        blood_tests: 'Blood Tests',
        collection_centers: 'Collection Centers',
        donors: 'Donors',
        hospitals: 'Hospitals',
        recommendations: 'Recommendations',
        hospital_users: 'Hospital Users',
        bloodbank_users: 'Blood Bank Users',
        patients: 'Patients',
        tracking: 'Tracking',
    };

    const actionMap = {
        read: 'View',
        write: 'Manage',
        delete: 'Delete',
    };

    return `${actionMap[action]} ${resourceMap[resource] ?? resource}`;
}

export const listHumanReadable = () => {
    const humanReadablePermissions: {
        label: string;
        value: string;
        resource: ResourceString;
        action: ActionString;
    }[] = [];

    resources.forEach((resource) => {
        actions.forEach((action) => {
            humanReadablePermissions.push(
                {
                    label: convertToHumanReadable(resource, action),
                    value: `${resource}:${action}`,
                    resource,
                    action,
                }
            );
        });
    })

    return humanReadablePermissions;
}


export const humanReadablePermissions = listHumanReadable();

export const getHumanReadablePermissions = (
    permissions: Record<ResourceString, ActionString[]>
) => {
    if (permissions['*']) return ['All Permissions'];

    const allowed: string[] = []

    humanReadablePermissions.map((permission) => {
        if (hasPermission(permissions, permission.resource, permission.action)) {
            allowed.push(permission.label);
        }
    })

    return allowed;
};