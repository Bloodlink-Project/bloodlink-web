'use client';

import HospitalDetail from '@/components/bloodbank/hospital-applications/hospital-detail';
import { useParams } from 'next/navigation';

export default function BloodRequestDetail() {
  const { id } = useParams<{ id: string }>();

  return <HospitalDetail id={id} />;
}
