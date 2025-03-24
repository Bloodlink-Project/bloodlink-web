import { SignupSchema } from '@/lib/schemas/auth/auth.schema';
import { Button, TextInput } from '@mantine/core';
import React from 'react';
import { Controller, UseFormReturn } from 'react-hook-form';

export default function HospitalDetailForm({
  form,
  onSubmit,
}: {
  form: UseFormReturn<SignupSchema>;
  onSubmit: () => void;
}) {
  return (
    <div className="flex flex-col gap-5 mt-8">
      <Controller
        control={form.control}
        name="hospital_name"
        render={({ field }) => (
          <TextInput
            withAsterisk
            label="Hospital Name"
            error={form?.formState?.errors?.hospital_name?.message as string}
            className="text-sm w-full placeholder:text-md"
            placeholder="Hospital Name"
            {...field}
          />
        )}
      />

      <Controller
        control={form.control}
        name="location"
        render={({ field }) => (
          <TextInput
            withAsterisk
            label="Hospital Address"
            placeholder="Hospital Address"
            error={form?.formState?.errors?.location?.message as string}
            className="text-sm w-full placeholder:text-md"
            {...field}
          />
        )}
      />

      <Controller
        control={form.control}
        name="license_document"
        render={({ field }) => (
          <TextInput
            withAsterisk
            label="Hospital License"
            placeholder="Link to hospital license or registration certificate"
            error={form?.formState?.errors?.license_document?.message as string}
            className="text-sm w-full placeholder:text-md"
            {...field}
          />
        )}
      />

      {/* <FileInput withAsterisk /> */}

      <Button onClick={onSubmit} mt={18} type="button">
        Continue
      </Button>
    </div>
  );
}
