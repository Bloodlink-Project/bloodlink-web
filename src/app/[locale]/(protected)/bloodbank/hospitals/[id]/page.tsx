'use client';
import HospitalApplicationReviewFormComponent from '@/components/bloodbank/hospital-applications/hospital-application';
import { useParams } from 'next/navigation';
import React from 'react';

export default function BloodRequestForm() {
  const { id } = useParams<{ id: string }>();

  return <HospitalApplicationReviewFormComponent id={id} />;
}
