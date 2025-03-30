'use client';

import Image from 'next/image';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  forgetPasswordSchema,
  ForgetPasswordSchema,
} from '@/lib/schemas/auth/auth.schema';
import { notifications } from '@mantine/notifications';
import { Button, SegmentedControl, TextInput } from '@mantine/core';
import React from 'react';
import { useResetPasswordMutation } from '@/lib/api/auth/auth';

export default function ForgetPassword() {
  const form = useForm<ForgetPasswordSchema>({
    resolver: zodResolver(forgetPasswordSchema),
    defaultValues: {
      email: '',
      accountType: 'hospital',
    },
  });

  const [resetPassword, { isLoading }] = useResetPasswordMutation();

  const onSubmit = async (data: ForgetPasswordSchema) => {
    try {
      await resetPassword(data).unwrap();
      notifications.show({
        title: 'Please check your email',
        message: 'Password reset link has been sent to your email.',
        color: 'green',
      });
    } catch {
      notifications.show({
        title: 'Error',
        message: 'Password reset link has expired or is invalid.',
        color: 'red',
      });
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

      <div className="flex flex-col justify-center h-fit gap-10 bg-white backdrop-blur-lg rounded-3xl lg:min-w-1/3 py-10 px-8 sm:px-16 md:px-28">
        <h1 className="font-semibold text-3xl">Reset your password</h1>

        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-5 w-full max-w-[450px]"
        >
          <div className="flex justify-end items-center w-full">
            <Controller
              control={form.control}
              name="accountType"
              render={({ field }) => (
                <SegmentedControl
                  value={field.value}
                  onChange={field.onChange}
                  data={[
                    { label: 'Bloodbank', value: 'bloodbank' },
                    { label: 'Hospital', value: 'hospital' },
                  ]}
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
                autoComplete="email"
                type="email"
                className="text-sm placeholder:text-md"
                placeholder="Email"
                error={form?.formState?.errors?.email?.message}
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
            Get password reset link
          </Button>
        </form>
      </div>
    </div>
  );
}
