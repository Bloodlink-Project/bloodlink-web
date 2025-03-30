'use client';

import React, { useState } from 'react';
import SideProfile from './side-profile';
import { Card, SegmentedControl } from '@mantine/core';
import ProfileForm from './profile-form';

const Profile = () => {
  const [type, setType] = useState('hospital');

  return (
    <Card className="h-fit bg-white" shadow="lg" radius={'lg'}>
      <div className="grid grid-cols-4">
        <div className="p-6">
          <h1 className="text-xl text-white flex items-center font-semibold self-start">
            {type === 'hospital' ? 'Hospital Profile' : 'User Profile'}
          </h1>
          <div className="hidden md:block">
            <SideProfile
              name="Hospital Name"
              licenseNumber="License Number"
              location="Location"
              contact="Contact"
            />
          </div>
        </div>

        <div className="col-span-3 flex-1 p-6">
          <div className="flex justify-end">
            <SegmentedControl
              data={[
                { label: 'Hospital', value: 'hospital' },
                { label: 'User', value: 'user' },
              ]}
              value={type}
              onChange={setType}
            />
          </div>
          <ProfileForm type={type} />
        </div>
      </div>
    </Card>
  );
};

export default Profile;
