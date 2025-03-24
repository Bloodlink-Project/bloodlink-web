'use client';

import React from 'react';
import Image from 'next/image';
import { useForm } from 'react-hook-form';

import { zodResolver } from '@hookform/resolvers/zod';
import { signup } from '@/actions/auth';
import { useRouter } from 'next/navigation';
import {
  Tabs,
  // SegmentedControl,
} from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { SignupSchema, signupSchema } from '@/lib/schemas/auth/auth.schema';
import { AccountType } from '@/lib/schemas/user/user.schema';
import HospitalContactPersonForm from '@/components/auth/contact-person-form';
import HospitalDetailForm from '@/components/auth/hospital-detail-form';
import { Link } from '@/i18n/navigations';

const Signup = () => {
  const form = useForm<SignupSchema>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      first_name: '',
      last_name: '',
      email: '',
      password: '',
      confirm_password: '',
    },
  });
  const router = useRouter();
  const [
    accountType,
    // setAccountType
  ] = React.useState<AccountType>(AccountType.Hospital);
  const [isLoading, setIsLoading] = React.useState(false);
  const [step, setStep] = React.useState('hospital_info');
  const [stepTwoEnabled, setStepTwoEnabled] = React.useState(false);

  const onNextStep = async () => {
    await form.trigger();
    form.clearErrors([
      'first_name',
      'last_name',
      'email',
      'password',
      'confirm_password',
    ]);

    console.log(form.formState.errors);
    if (
      !form.formState.errors.hospital_name &&
      !form.formState.errors.location &&
      !form.formState.errors.license_document
    ) {
      setStepTwoEnabled(true);
      setStep('contact_info');
    }
  };

  const onSubmit = async (data: SignupSchema) => {
    try {
      setIsLoading(true);
      const response = await signup(data, accountType);
      if (response.status === 200) {
        router.push('/auth/login');
        notifications.show({
          title: 'Account created successfully!',
          message: 'You can now login to your account.',
          color: 'green',
        });
      } else {
        notifications.show({
          title: response.message ? 'Error' : 'Unable to create account.',
          message: response.message,
          color: 'red',
        });
      }
    } catch {
      notifications.show({
        title: 'Unable to create account.',
        message: 'Please try again later.',
        color: 'red',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex justify-between bg-gradient-to-br from-[#FFCBD7] to-[#BFC2FF] w-screen h-full">
      <div className="font-semibold text-3xl mt-14 ml-10 hidden md:block">
        <h1>Join Bloodlink,</h1>
        <h1 className="mt-5">save lives!</h1>
      </div>
      <div className="relative w-full lg:w-2/3 flex flex-col items-center h-screen bg-white bg-opacity-50 pt-16">
        <Image
          src="/robot.png"
          alt="This is a blood robot"
          width={330}
          height={300}
          className="absolute -left-40 bottom-0 opacity-5 md:opacity-100"
        />
        <Image
          src="/Ellipse.png"
          alt="This is a blood robot"
          width={200}
          height={300}
          className="absolute right-0 top-0 opacity-20 md:opacity-100"
        />

        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col w-full max-w-[500px] gap-3 z-10 px-8 overflow-auto no-scrollbar"
        >
          <div className="flex justify-end items-center w-full mb-6">
            {/* <SegmentedControl
              value={accountType}
              onChange={(value) => setAccountType(value as AccountType)}
              data={[
                { label: 'Individual Donor', value: 'Donor' },
                { label: 'Hospital', value: 'Hospital' },
              ]}
            /> */}
          </div>

          <h1 className="font-semibold text-3xl -mt-8 mx-auto z-10 sticky top-0 p-8 backdrop-blur-2xl bg-[#ffffffcc] w-full">
            {accountType === 'Donor'
              ? 'Create a Donor Account'
              : 'Create a Hospital Account'}
          </h1>

          <Tabs
            defaultValue={step}
            value={step}
            onChange={(value) => setStep(value as string)}
          >
            <Tabs.List mb={18}>
              <Tabs.Tab value={'hospital_info'}>Hospital Information</Tabs.Tab>
              <Tabs.Tab value={'contact_info'} disabled={!stepTwoEnabled}>
                Contact Person Details
              </Tabs.Tab>
            </Tabs.List>

            <Tabs.Panel value={'hospital_info'}>
              <HospitalDetailForm form={form} onSubmit={onNextStep} />
            </Tabs.Panel>
            <Tabs.Panel value={'contact_info'}>
              <HospitalContactPersonForm form={form} isLoading={isLoading} />
            </Tabs.Panel>
          </Tabs>

          {step === 'hospital_info' && (
            <div className="mt-4 pt-4 border-t border-gray-300 mb-8">
              <p className="text-center">
                Already have an account?{' '}
                <span className="text-[#DD2804]">
                  <Link href="/auth/login">Login</Link>
                </span>
              </p>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default Signup;
