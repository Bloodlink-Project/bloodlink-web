'use client';

import { SignupSchema } from '@/lib/schemas/auth/auth.schema';
import { Button, PasswordInput, Text, TextInput } from '@mantine/core';
import React from 'react';
import { Controller, UseFormReturn } from 'react-hook-form';

export default function HospitalContactPersonForm({
  form,
  isLoading,
}: {
  form: UseFormReturn<SignupSchema>;
  isLoading: boolean;
}) {
  return (
    <div className="flex flex-col gap-5 mt-8">
      <div>
        <Text>
          This user will be the administrator for the hospital account once your
          application is approved.
        </Text>
      </div>

      <div className="flex items-start justify-between w-full gap-5">
        <Controller
          control={form.control}
          name="first_name"
          render={({ field }) => (
            <TextInput
              withAsterisk
              label="First Name"
              error={form?.formState?.errors?.first_name?.message as string}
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
              error={form?.formState?.errors?.last_name?.message as string}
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
            error={form?.formState?.errors?.email?.message as string}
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
            error={form?.formState?.errors?.password?.message as string}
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
            error={form?.formState?.errors?.confirm_password?.message as string}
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
        loading={isLoading}
      >
        Create Account
      </Button>
    </div>
  );
}
