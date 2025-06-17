'use client';
import DonorDetailComponent from '@/components/bloodbank/donors/donor-detail';
import { useParams } from 'next/navigation';
import React from 'react';

export default function DonorDetail() {
  const { id } = useParams<{ id: string }>();

  return <DonorDetailComponent id={decodeURIComponent(id)} />;
}
