'use client';

import Image from 'next/image';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import {
  ResetPasswordSchema,
  resetPasswordSchema,
} from '@/lib/schemas/auth/auth.schema';
import { notifications } from '@mantine/notifications';
import {
  Button,
  LoadingOverlay,
  PasswordInput,
  TextInput,
} from '@mantine/core';
import { useSearchParams } from 'next/navigation';
import React, { useEffect } from 'react';
import { useVerifyPasswordResetMutation } from '@/lib/api/auth/auth';

export default function ConfirmPasswordReset() {
  const searchParams = useSearchParams();

  const form = useForm<ResetPasswordSchema>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      email: '',
      password: '',
      confirm_password: '',
    },
  });

  const [verifyPasswordReset, { isLoading }] = useVerifyPasswordResetMutation();

  const router = useRouter();

  useEffect(() => {
    const accountType = searchParams.get('type');
    const token = searchParams.get('token');

    if (!accountType || !token) {
      router.push('/auth/login');
    }
  }, [router, searchParams]);

  const onSubmit = async (data: ResetPasswordSchema) => {
    const accountType = searchParams.get('type');
    const token = searchParams.get('token');

    if (!accountType || !token) {
      notifications.show({
        title: 'Error',
        message: 'Token has expired or is invalid.',
        color: 'red',
      });
      return;
    }

    try {
      await verifyPasswordReset({
        accountType,
        email: data.email,
        token: token,
        password: data.password,
      }).unwrap();
      notifications.show({
        title: 'Success!',
        message: 'Your password is updated. Please logged in.',
        color: 'green',
      });
      router.push('/auth/login?type=' + accountType);
    } catch {
      notifications.show({
        title: 'Error',
        message: 'Password reset link has expired or is invalid.',
        color: 'red',
      });
    }
  };

  const type = searchParams.get('type');
  const token = searchParams.get('token');

  return (
    <div className="bg-gradient-to-br from-[#FFCBD7] to-[#BFC2FF] flex items-center justify-center h-screen relative">
      <LoadingOverlay visible={!token || !type} />
      <Image
        src="/Leftellipse.svg"
        alt="This is a decoration"
        width={480}
        height={450}
        className="absolute top-0 right-0 z-0"
      />

      {type && token && (
        <div className="flex flex-col justify-center h-fit gap-10 bg-white backdrop-blur-lg rounded-3xl lg:min-w-1/3 py-10 px-8 sm:px-16 md:px-28">
          <h1 className="font-semibold text-3xl">Set your password</h1>

          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex flex-col gap-5 w-full max-w-[450px]"
          >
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

            <Controller
              control={form.control}
              name="confirm_password"
              render={({ field }) => (
                <PasswordInput
                  error={form?.formState?.errors?.confirm_password?.message}
                  autoComplete="current-password webauthn"
                  withAsterisk
                  label="Confirm Password"
                  className="text-sm placeholder:text-md"
                  placeholder="Confirm Password"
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
              Submit
            </Button>
          </form>
        </div>
      )}
    </div>
  );
}
