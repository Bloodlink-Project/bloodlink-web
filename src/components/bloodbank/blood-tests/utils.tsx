import { BloodTestType } from '@/lib/schemas/blood-tests/blood-tests.schema';
import { FieldType } from '@/lib/schemas/common/types';
import { getFormattedDate } from '@/shared/date';
import {
  IconAlertTriangle,
  IconCheck,
  IconFlask,
  IconX,
} from '@tabler/icons-react';

export const getResultStatus = (result: Record<string, any>) => {
  if (result.verdict) {
    return result.verdict?.value?.toLowerCase();
  }
  return 'Not Applicable';
};

export const getStatusColor = (status: string) => {
  switch (status.toLowerCase()) {
    case 'positive':
    case 'abnormal':
    case 'failed':
    case 'fail':
      return 'red';
    case 'negative':
    case 'normal':
    case 'passed':
    case 'pass':
    case 'not applicable':
      return 'green';
    case 'pending':
    case 'in_progress':
      return 'yellow';
    case 'inconclusive':
      return 'orange';
    default:
      return 'gray';
  }
};

export const getStatusIcon = (status: string) => {
  switch (status.toLowerCase()) {
    case 'positive':
    case 'abnormal':
    case 'failed':
    case 'fail':
      return <IconX size={16} />;
    case 'negative':
    case 'normal':
    case 'passed':
    case 'pass':
    case 'not applicable':
      return <IconCheck size={16} />;
    case 'pending':
    case 'in_progress':
      return <IconAlertTriangle size={16} />;
    default:
      return <IconFlask size={16} />;
  }
};

export const formatTestResults = (
  result: Record<string, any>,
  testType: BloodTestType
) => {
  const entries = Object.entries(result).filter(
    ([key]) => key !== 'status' && key !== 'notes'
  );

  return entries.map(([key, value]) => {
    const name = testType?.fields?.[key]?.name;
    const type = testType?.fields?.[key]?.type;

    return {
      label: name?.replace(/_/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase()),
      value:
        type === FieldType.DATE ? getFormattedDate(value.value) : value.value,
    };
  });
};

export const getVerdict = (
  result: Record<string, any>,
  testType: BloodTestType
) => {
  const status = getResultStatus(result);
  const formattedResults = formatTestResults(result, testType);

  return {
    status,
    color: getStatusColor(status),
    icon: getStatusIcon(status),
    formattedResults,
  };
};
