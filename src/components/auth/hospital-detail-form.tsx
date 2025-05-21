'use client';

import { useFileUpload } from '@/lib/api/file/file-hooks';
import { SignupSchema } from '@/lib/schemas/auth/auth.schema';
import { Button, FileInput, Radio, Stack, TextInput } from '@mantine/core';
import { IconUpload } from '@tabler/icons-react';
import React, { useEffect, useState } from 'react';
import { Controller, UseFormReturn } from 'react-hook-form';

export default function HospitalDetailForm({
  form,
  onSubmit,
}: {
  form: UseFormReturn<SignupSchema>;
  onSubmit: () => void;
}) {
  const [licenseInputMode, setLicenseInputMode] = useState<'url' | 'file'>(
    'url'
  );
  const { uploadFile, isLoading, error, uploadedData } = useFileUpload();

  useEffect(() => {
    if (error) {
      form.setError('license_document', {
        type: 'manual',
        message: error,
      });
    } else {
      form.clearErrors('license_document');
    }
  }, [error, form]);

  const handleContinue = async () => {
    if (licenseInputMode === 'file' && uploadedData) {
      form.setValue(
        'license_document',
        JSON.stringify({ type: 's3', ...uploadedData })
      );
    } else if (licenseInputMode === 'url') {
      const licenseUrl = form.getValues('license_document');
      if (!licenseUrl) {
        form.setError('license_document', {
          type: 'manual',
          message: 'License URL is required',
        });
        return;
      } else {
        form.setValue(
          'license_document',
          JSON.stringify({
            type: 'url',
            url: licenseUrl,
          })
        );
      }
    }
    onSubmit();
  };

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

      <Stack>
        <Radio.Group
          value={licenseInputMode}
          onChange={(value) => {
            setLicenseInputMode(value as 'url' | 'file');
          }}
          label="Select how you want to provide your hospital license"
          description=""
          withAsterisk
        >
          <Stack gap="sm">
            <Radio value="url" label="Provide a link to the license" />
            <Radio value="file" label="Upload license file" />
          </Stack>
        </Radio.Group>

        {licenseInputMode === 'url' && (
          <Controller
            control={form.control}
            name="license_document"
            render={({ field }) => (
              <TextInput
                withAsterisk
                label="Hospital License"
                placeholder="Link to hospital license or registration certificate"
                error={
                  form?.formState?.errors?.license_document?.message as string
                }
                className="text-sm w-full placeholder:text-md"
                {...field}
              />
            )}
          />
        )}

        {licenseInputMode === 'file' && (
          <FileInput
            label="Hospital License"
            placeholder="Upload Hospital License"
            error={form?.formState?.errors?.license_document?.message as string}
            className="text-sm w-full placeholder:text-md"
            accept="application/pdf,image/png,image/jpeg"
            rightSection={<IconUpload size={16} stroke={1.5} />}
            disabled={isLoading}
            onChange={(file) => {
              if (file) uploadFile(file);
            }}
            withAsterisk
          />
        )}
      </Stack>

      <Button
        onClick={handleContinue}
        mt={18}
        type="button"
        loading={isLoading}
      >
        Continue
      </Button>
    </div>
  );
}
