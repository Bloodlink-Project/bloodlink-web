'use client';

import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

interface EditProfileFormProps {
  type: string;
}
const EditProfileForm = (props: EditProfileFormProps) => {
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const initialFormValues =
    props.type === 'user'
      ? { name: '', typeOfHospital: '' }
      : { firstName: '', lastName: '' };

  interface FormValues {
    name?: string;
    typeOfHospital?: string;
    firstName?: string;
    lastName?: string;
    email: string;
    address: string;
    contactNumber: string;
    oldPassword: string;
    newPassword: string;
  }

  const [formValues, setFormValues] = useState<FormValues>({
    ...initialFormValues,
    email: '',
    address: '',
    contactNumber: '',
    oldPassword: '',
    newPassword: '',
  });

  const [formErrors, setFormErrors] = useState({
    ...initialFormValues,
    email: '',
    address: '',
    contactNumber: '',
    oldPassword: '',
    newPassword: '',
  });

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormValues({
      ...formValues,
      [name]: value,
    });

    let error = '';
    if (name === 'email') {
      error = validateEmail(value) ? '' : 'Email is invalid';
    }
    if (
      name === 'firstName' ||
      name === 'lastName' ||
      name === 'address' ||
      name === 'contactNumber' ||
      name === 'typeOfHospital'
    ) {
      error = value ? '' : 'Field is required';
    }
    if (name === 'newPassword') {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      error = value.length > 6 ? '' : 'Password is too short';
    }
  };

  const handleOldPasswordVisibility = () => {
    setShowOldPassword((prev) => !prev);
  };

  const handleNewPasswordVisibility = () => {
    setShowNewPassword((prev) => !prev);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const errors = { ...formErrors };

    if (!formValues.name) {
      errors.name = 'Name is required';
    }
    if (!formValues.typeOfHospital) {
      errors.typeOfHospital = 'Type of hospital is required';
    }
    if (!formValues.email) {
      errors.email = 'Email is required';
    }
    if (!formValues.address) {
      errors.address = 'Address is required';
    }
    if (!formValues.contactNumber) {
      errors.contactNumber = 'Contact number is required';
    }
    if (!formValues.oldPassword) {
      errors.oldPassword = 'Old password is required';
    }
    if (!formValues.newPassword) {
      errors.newPassword = 'New password is required';
    }

    setFormErrors(errors);

    if (Object.values(errors).every((error) => !error)) {
      setFormValues({
        name: '',
        typeOfHospital: '',
        email: '',
        address: '',
        contactNumber: '',
        oldPassword: '',
        newPassword: '',
      });
    }
  };

  const handleCancel = () => {
    // Add your cancel logic here
    console.log('Cancel button clicked');
  };

  return (
    <form onSubmit={handleSubmit} className="ml-5 mt-6">
      <h1 className="text-2xl font-semibold mb-6">Edit Profile</h1>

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
                value={formValues.name}
                onChange={handleChange}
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
                value={formValues.name}
                onChange={handleChange}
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
                value={formValues.name}
                onChange={handleChange}
              />
            </div>

            <div>
              <label
                htmlFor="typeOfHospital"
                className="block text-sm text-gray-700"
              >
                Type Of Hospital
              </label>
              <Select
                name="typeOfHospital"
                value={formValues.typeOfHospital}
                onValueChange={(value) =>
                  setFormValues({ ...formValues, typeOfHospital: value })
                }
              >
                <SelectTrigger
                  className={`mt-1 p-2 w-full border border-gray-300 rounded-md ${
                    !formValues.typeOfHospital ? 'text-gray-400' : 'text-black'
                  }`}
                >
                  <SelectValue placeholder="Type Of Hospital" />
                </SelectTrigger>
                <SelectContent className="bg-white min-w-[200px] shadow-lg rounded-md">
                  <SelectItem value="1" className="p-3 hover:bg-gray-100">
                    Government
                  </SelectItem>
                  <SelectItem value="2" className="p-3 hover:bg-gray-100">
                    Private
                  </SelectItem>
                </SelectContent>
              </Select>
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
          />
        </div>

        <div className="relative">
          <label htmlFor="oldPassword" className="block text-sm text-gray-700">
            Old Password
          </label>
          <Input
            id="oldPassword"
            type={showOldPassword ? 'text' : 'password'}
            name="oldPassword"
            placeholder="Old Password"
            className="mt-1 pr-10 text-sm"
          />
          <FontAwesomeIcon
            icon={showOldPassword ? faEyeSlash : faEye}
            className="absolute top-[2rem] right-3 text-gray-400 cursor-pointer"
            onClick={handleOldPasswordVisibility}
          />
        </div>

        <div className="relative">
          <label htmlFor="newPassword" className="block text-sm text-gray-700">
            New Password
          </label>
          <Input
            id="newPassword"
            type={showNewPassword ? 'text' : 'password'}
            name="newPassword"
            placeholder="New Password"
            className="mt-1 pr-10 text-sm"
          />
          <FontAwesomeIcon
            icon={showNewPassword ? faEyeSlash : faEye}
            className="absolute top-[2rem] right-3 text-gray-400 cursor-pointer"
            onClick={handleNewPasswordVisibility}
          />
        </div>
      </div>

      <div className="mt-6 flex space-x-4">
        <Button
          variant="outline"
          type="button"
          className="font-semibold border-black"
          onClick={handleCancel}
        >
          Cancel
        </Button>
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

export default EditProfileForm;
