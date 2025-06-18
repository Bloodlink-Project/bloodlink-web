import { ComponentType } from '@/lib/schemas/common/types';
import {
  IconCalendar,
  IconDroplet,
  IconCircleCheck,
  IconAlertCircle,
  IconCircleX,
} from '@tabler/icons-react';

type VolumeRange = { min: number; max: number };

const componentVolumeRatio: Record<ComponentType, [number, number]> = {
  'Whole Blood': [0.95, 1.0], // 95–100% of donation size
  'Packed Red Cells (RBCs)': [0.5, 0.7], // 50–70%
  'Plasma (FFP)': [0.35, 0.5], // 35–50%
  Platelets: [0.06, 0.15], // 6–15%
  Cryoprecipitate: [0.02, 0.05], // 2–5%
  'Granulocytes (WBCs)': [0.02, 0.07], // 2–7%
};

export function getExpectedComponentVolumeRange(
  donationVolume: number,
  componentType: ComponentType
): VolumeRange {
  const ratio = componentVolumeRatio[componentType];
  return {
    min: Math.round(donationVolume * ratio[0]),
    max: Math.round(donationVolume * ratio[1]),
  };
}

export function getStatusColor(status: string): string {
  switch (status?.toLowerCase()) {
    case 'available':
      return 'green';
    case 'expired':
      return 'red';
    case 'used':
      return 'blue';
    case 'quarantine':
      return 'yellow';
    default:
      return 'gray';
  }
}

export function getStatusIcon(status: string) {
  switch (status?.toLowerCase()) {
    case 'available':
      return <IconCircleCheck size={16} />;
    case 'expired':
      return <IconCircleX size={16} />;
    case 'used':
      return <IconDroplet size={16} />;
    case 'quarantine':
      return <IconAlertCircle size={16} />;
    default:
      return <IconCalendar size={16} />;
  }
}

export const getBloodComponentColor = (bloodComponent?: string) => {
  if (!bloodComponent) return 'gray';

  if (bloodComponent.includes('Whole Blood')) return 'red';
  if (
    bloodComponent.includes('Packed Red Cells') ||
    bloodComponent.includes('RBCs')
  )
    return 'crimson';
  if (bloodComponent.includes('Plasma') || bloodComponent.includes('FFP'))
    return 'purple';
  if (bloodComponent.includes('Platelets')) return 'yellow';
  if (bloodComponent.includes('Cryoprecipitate')) return 'teal';
  if (
    bloodComponent.includes('Granulocytes') ||
    bloodComponent.includes('WBCs')
  )
    return 'blue';

  return 'black';
};

export const getBloodGroupColor = (bloodGroup?: string) => {
  if (!bloodGroup) return 'gray';

  if (bloodGroup.includes('AB')) return 'purple';
  if (bloodGroup.includes('A')) return 'red';
  if (bloodGroup.includes('B')) return 'orange';
  if (bloodGroup.includes('O')) return 'blue';

  return 'gray';
};

export function getBloodUnitStatus({
  referenceDate = new Date(),
  expiry_date,
  component_type,
  collection_date,
}: {
  referenceDate: Date;
  component_type: ComponentType;
  expiry_date?: Date | string;
  collection_date: Date | string;
}): string {
  const expiryDate = expiry_date
    ? new Date(expiry_date)
    : calculateExpiryDate(component_type, new Date(collection_date as Date));

  // Calculate days remaining
  const timeDiff = expiryDate.getTime() - referenceDate.getTime();
  const daysRemaining = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));

  // Determine status based on blood type and days remaining
  switch (component_type) {
    case 'Packed Red Cells (RBCs)':
      if (daysRemaining <= 0) return 'red';
      if (daysRemaining <= 7) return 'orange'; // Last week
      return 'green';

    case 'Whole Blood':
      if (daysRemaining <= 0) return 'red';
      if (daysRemaining <= 3) return 'orange'; // Last 3 days
      return 'green';

    case 'Platelets':
      if (daysRemaining <= 0) return 'red';
      if (daysRemaining <= 1) return 'orange'; // Last day
      return 'green';

    case 'Plasma (FFP)':
      // Frozen plasma lasts 1 year (365 days) when stored at -18°C or colder
      if (daysRemaining <= 0) return 'red';
      if (daysRemaining <= 30) return 'orange'; // Last month
      return 'green';

    case 'Cryoprecipitate':
      // Cryoprecipitate lasts 1 year when frozen
      if (daysRemaining <= 0) return 'red';
      if (daysRemaining <= 30) return 'orange'; // Last month
      return 'green';

    default:
      return 'red';
  }
}

function calculateExpiryDate(type: ComponentType, collectionDate: Date): Date {
  const expiryDate = new Date(collectionDate);

  switch (type) {
    case 'Packed Red Cells (RBCs)':
      expiryDate.setDate(expiryDate.getDate() + 42);
      break;
    case 'Whole Blood':
      expiryDate.setDate(expiryDate.getDate() + 21);
      break;
    case 'Platelets':
      expiryDate.setDate(expiryDate.getDate() + 5);
      break;
    case 'Plasma (FFP)':
    case 'Cryoprecipitate':
      expiryDate.setFullYear(expiryDate.getFullYear() + 1);
      break;
  }

  return expiryDate;
}

export interface BloodComponentColors {
  background: string;
  foreground: string;
  borderColor?: string;
}

export const getBloodComponentColorTheme = (
  bloodComponent?: string
): BloodComponentColors => {
  if (!bloodComponent) {
    return {
      background: '#f8f9fa', // light gray
      foreground: '#495057', // dark gray
      borderColor: '#dee2e6',
    };
  }

  if (bloodComponent.includes('Whole Blood')) {
    return {
      background: '#fee2e2', // light red background
      foreground: '#991b1b', // dark red text
      borderColor: '#fca5a5',
    };
  }

  if (
    bloodComponent.includes('Packed Red Cells') ||
    bloodComponent.includes('RBCs')
  ) {
    return {
      background: '#fecaca', // lighter red background
      foreground: '#7f1d1d', // very dark red text
      borderColor: '#f87171',
    };
  }

  if (bloodComponent.includes('Plasma') || bloodComponent.includes('FFP')) {
    return {
      background: '#f3e8ff', // light purple background
      foreground: '#581c87', // dark purple text
      borderColor: '#c084fc',
    };
  }

  if (bloodComponent.includes('Platelets')) {
    return {
      background: '#fef3c7', // light yellow background
      foreground: '#92400e', // dark amber text
      borderColor: '#fcd34d',
    };
  }

  if (bloodComponent.includes('Cryoprecipitate')) {
    return {
      background: '#ccfbf1', // light teal background
      foreground: '#134e4a', // dark teal text
      borderColor: '#5eead4',
    };
  }

  if (
    bloodComponent.includes('Granulocytes') ||
    bloodComponent.includes('WBCs')
  ) {
    return {
      background: '#dbeafe', // light blue background
      foreground: '#1e3a8a', // dark blue text
      borderColor: '#60a5fa',
    };
  }

  return {
    background: '#f1f5f9', // light slate background
    foreground: '#0f172a', // very dark slate text
    borderColor: '#cbd5e1',
  };
};
