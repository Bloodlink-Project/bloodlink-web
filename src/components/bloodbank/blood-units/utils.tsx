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
