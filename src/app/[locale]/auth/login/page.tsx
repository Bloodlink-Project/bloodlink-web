'use client';

import React, { useEffect } from 'react';
import { Link } from '@/i18n/navigations';
import Image from 'next/image';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { login } from '@/actions/auth';
import { useRouter, useSearchParams } from 'next/navigation';
import { LoginSchema, loginSchema } from '@/lib/schemas/auth/auth.schema';
import { notifications } from '@mantine/notifications';
import {
  Button,
  PasswordInput,
  SegmentedControl,
  TextInput,
} from '@mantine/core';
import { useAppDispatch } from '@/lib/hooks';
import { setToken, setUser } from '@/lib/state/auth/slice';
import { AccountType } from '@/lib/schemas/user/user.schema';

const Login = () => {
  const form = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const searchParams = useSearchParams();
  const [accountType, setAccountType] = React.useState<AccountType>(
    AccountType.Bloodbank
  );

  const [isLoading, setIsLoading] = React.useState(false);
  const router = useRouter();
  const dispatch = useAppDispatch();

  useEffect(() => {
    const types = {
      hospital: 'Hospital',
      donor: 'Donor',
      bloodbank: 'Bloodbank',
    };
    if (Object.keys(types).includes(searchParams.get('type') ?? '')) {
      setAccountType(types[searchParams.get('type') ?? ''] as AccountType);
    }
  }, [searchParams]);

  const onSubmit = async (data: LoginSchema) => {
    try {
      setIsLoading(true);
      const response = await login(data, accountType);

      if (response.status === 200) {
        router.push(`/${accountType.toLocaleLowerCase()}/dashboard`);
        dispatch(setToken(response.token));
        dispatch(setUser(response.user));
        notifications.show({
          title: 'Welcome back!',
          message: 'You have successfully logged in.',
          color: 'green',
        });
      } else {
        notifications.show({
          title: response.message ? 'Error' : 'Unable to login.',
          message: 'Invalid credentials.',
          color: 'red',
        });
      }
    } catch {
      notifications.show({
        title: 'Unable to login.',
        message: 'Please try again later.',
        color: 'red',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-[#FFCBD7] to-[#BFC2FF] flex items-center justify-center h-screen relative">
      <Image
        src="/Leftellipse.svg"
        alt="This is a decoration"
        width={480}
        height={450}
        className="absolute top-0 right-0 z-0"
      />

      <div className="flex flex-col items-center justify-center h-fit gap-10 bg-white backdrop-blur-lg rounded-3xl lg:min-w-1/3 py-10 px-8 sm:px-16 md:px-28">
        <h1 className="font-semibold text-3xl">Welcome back!</h1>

        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-5 w-full max-w-[450px]"
        >
          <div className="flex justify-end items-center w-full">
            <SegmentedControl
              value={accountType}
              onChange={(value) => setAccountType(value as AccountType)}
              data={[
                { label: 'Bloodbank', value: 'Bloodbank' },
                { label: 'Hospital', value: 'Hospital' },
              ]}
            />
          </div>

          <Controller
            control={form.control}
            name="email"
            render={({ field }) => (
              <TextInput
                withAsterisk
                label="Email"
                autoComplete="email"
                type="email"
                className="text-sm placeholder:text-md"
                placeholder="Email"
                error={form?.formState?.errors?.email?.message}
                {...field}
              />
            )}
          />

          <Controller
            control={form.control}
            name="password"
            render={({ field }) => (
              <PasswordInput
                error={form?.formState?.errors?.password?.message}
                autoComplete="current-password webauthn"
                withAsterisk
                label="Password"
                className="text-sm placeholder:text-md"
                placeholder="Password"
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
            loading={isLoading}
          >
            Login
          </Button>

          <div>
            <p className="text-center mt-2">
              Don&apos;t have an account?{' '}
              <span className="text-[#DD2804]">
                <Link href="/auth/signup">Sign up</Link>
              </span>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
