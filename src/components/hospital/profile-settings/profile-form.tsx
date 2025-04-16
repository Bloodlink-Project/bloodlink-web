'use client';

import React from 'react';
import { Button, Input } from '@mantine/core';
import { useAppSelector } from '@/lib/hooks';
import {
  useGetHospitalContactPersonQuery,
  useReadHospitalQuery,
} from '@/lib/api/hospital/hospital.api';

interface EditProfileFormProps {
  type: string;
}
const ProfileForm = (props: EditProfileFormProps) => {
  const user = useAppSelector((state) => state.auth.user);
  const { data: hospital } = useReadHospitalQuery(user?.hospital?.id ?? '', {
    skip: !user,
  });
  const { data: hospitalContactPerson } = useGetHospitalContactPersonQuery(
    { hospitalId: user?.hospital?.id ?? '' },
    {
      skip: !user,
    }
  );

  const handleSubmit = (event: React.FormEvent) => {
    console.log(event);
  };

  return (
    <form onSubmit={handleSubmit} className="ml-5 mt-6">
      <h1 className="text-2xl font-semibold mb-6">
        {props.type === 'hospital' ? 'Hospital' : 'User'} Profile
      </h1>

      <div className="space-y-7">
        {props.type === 'user' ? (
          <div className="flex justify-between w-full">
            <div className="w-1/2 pr-2">
              <label
                htmlFor="firstName"
                className="block text-sm text-gray-700"
              >
                First Name
              </label>
              <Input
                type="text"
                id="firstName"
                name="firstName"
                placeholder="First Name"
                className="mt-1 text-sm"
                value={user?.first_name ?? ''}
                readOnly
              />
            </div>

            <div className="w-1/2 pl-2">
              <label htmlFor="lastName" className="block text-sm text-gray-700">
                Last Name
              </label>
              <Input
                type="text"
                id="lastName"
                name="lastName"
                placeholder="Last Name"
                className="mt-1 text-sm"
                value={user?.last_name ?? ''}
                readOnly
              />
            </div>
          </div>
        ) : (
          <>
            <div>
              <label htmlFor="name" className="block text-sm text-gray-700">
                Name
              </label>
              <Input
                type="text"
                id="name"
                name="name"
                placeholder="Name"
                className="mt-1 text-sm"
                value={hospital?.name ?? ''}
                readOnly
              />
            </div>
          </>
        )}

        <div>
          <label htmlFor="email" className="block text-sm text-gray-700">
            Email
          </label>
          <Input
            type="email"
            id="email"
            name="email"
            placeholder="Email"
            className="mt-1 text-sm"
            value={
              props.type === 'hospital'
                ? hospitalContactPerson?.email ?? ''
                : user?.email ?? ''
            }
            readOnly
          />
        </div>

        <div>
          <label htmlFor="address" className="block text-sm text-gray-700">
            Address
          </label>
          <Input
            id="address"
            name="address"
            placeholder="Address"
            className="mt-1 text-sm"
            value={hospital?.location ?? ''}
            readOnly
          />
        </div>

        <div>
          <label
            htmlFor="contactNumber"
            className="block text-sm text-gray-700"
          >
            Contact Number
          </label>
          <Input
            id="contactNumber"
            name="contactNumber"
            placeholder="Contact Number"
            className="mt-1 text-sm"
            value={hospitalContactPerson?.phone_number ?? ''}
            readOnly
          />
        </div>
      </div>

      <div className="mt-6 flex space-x-4 justify-end">
        <Button
          type="submit"
          className=" bg-[#F83625] text-white font-semibold"
        >
          Save
        </Button>
      </div>
    </form>
  );
};

export default ProfileForm;
