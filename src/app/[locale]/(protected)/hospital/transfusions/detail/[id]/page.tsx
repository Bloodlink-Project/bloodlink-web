'use client';
import TransfusionDetail from '@/components/hospital/transfusions/transfusion-detail';
import { useParams } from 'next/navigation';
import React from 'react';

export default function BloodTestTypeForm() {
  const { id } = useParams<{ id: string }>();

  return <TransfusionDetail id={decodeURIComponent(id)} />;
}
