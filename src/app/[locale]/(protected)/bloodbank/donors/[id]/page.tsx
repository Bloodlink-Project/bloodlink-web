'use client';
import BloodDonationForm from '@/components/bloodbank/donors/blood-donation-form';
// import DonorFormComponent from '@/components/bloodbank/donors/donor-form';
// import { useParams } from 'next/navigation';
import React from 'react';

export default function DonorForm() {
  // const { id } = useParams<{ id: string }>();

  return <BloodDonationForm />;

  // return (
  //   <DonorFormComponent
  //     mode={decodeURIComponent(id) === '+' ? 'create' : 'update'}
  //     id={decodeURIComponent(id)}
  //   />
  // );
}
