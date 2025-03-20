'use client';

import React from 'react';
import Image from 'next/image';
import { Link } from '@/i18n/navigations';
import { Controller, useForm } from 'react-hook-form';

import { zodResolver } from '@hookform/resolvers/zod';
import { signup } from '@/actions/auth';
import { useRouter } from 'next/navigation';
import { Button, Loader, PasswordInput, TextInput } from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { SignupDto, signupSchema } from '@/lib/schemas/auth/auth.schema';

const Signup = () => {
  const form = useForm<SignupDto>({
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
  const [isLoading, setIsLoading] = React.useState(false);

  const onSubmit = async (data: SignupDto) => {
    try {
      setIsLoading(true);
      const response = await signup(data);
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
      <div className="relative w-full lg:w-2/3 flex flex-col items-center h-screen bg-white bg-opacity-50 pt-20">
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
          className="flex flex-col w-full max-w-[500px] gap-3 z-10 px-8 my-8"
        >
          <h1 className="font-semibold text-3xl mx-auto mb-8 z-10">
            Create your account
          </h1>

          <div className="flex items-start justify-between w-full gap-5">
            <Controller
              control={form.control}
              name="first_name"
              render={({ field }) => (
                <TextInput
                  withAsterisk
                  label="First Name"
                  error={form?.formState?.errors?.first_name?.message}
                  autoComplete="name"
                  className="text-sm w-full placeholder:text-md"
                  placeholder="First Name"
                  {...field}
                />
              )}
            />

            <Controller
              control={form.control}
              name="last_name"
              render={({ field }) => (
                <TextInput
                  withAsterisk
                  label="Last Name"
                  error={form?.formState?.errors?.last_name?.message}
                  autoComplete="name"
                  className="text-sm w-full placeholder:text-md"
                  placeholder="Last Name"
                  {...field}
                />
              )}
            />
          </div>

          <Controller
            control={form.control}
            name="email"
            render={({ field }) => (
              <TextInput
                withAsterisk
                label="Email"
                error={form?.formState?.errors?.email?.message}
                autoComplete="email"
                type="email"
                className="text-sm placeholder:text-md"
                placeholder="Email"
                {...field}
              />
            )}
          />

          <Controller
            control={form.control}
            name="password"
            render={({ field }) => (
              <PasswordInput
                withAsterisk
                label="Password"
                error={form?.formState?.errors?.password?.message}
                className="text-sm placeholder:text-md"
                placeholder="Password"
                {...field}
              />
            )}
          />

          <Controller
            control={form.control}
            name="confirm_password"
            render={({ field }) => (
              <PasswordInput
                label="Confirm Password"
                withAsterisk
                error={form?.formState?.errors?.confirm_password?.message}
                className="text-sm placeholder:text-md"
                placeholder="Re-enter password"
                {...field}
              />
            )}
          />

          <Button
            gradient={{
              from: '#791818',
              to: '#0955B5',
              deg: 45,
            }}
            variant="gradient"
            type="submit"
          >
            <>{isLoading ? <Loader size={'sm'} /> : 'Create Account'}</>
          </Button>

          <div>
            <p className="text-center">
              Already have an account?{' '}
              <span className="text-[#DD2804]">
                <Link href="/auth/login">Login</Link>
              </span>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Signup;
