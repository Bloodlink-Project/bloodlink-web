'use client';
import TransfusionForm from '@/components/hospital/transfusions/transfusion-form';
import { useParams } from 'next/navigation';
import React from 'react';

export default function TransfusionPage() {
  const { id } = useParams<{ id: string }>();

  return <TransfusionForm id={decodeURIComponent(id)} />;
}
