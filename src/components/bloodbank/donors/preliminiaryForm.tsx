"use client";

import { useForm } from "@mantine/form";
import { TextInput, Select, Radio, Button, Group } from "@mantine/core";
import { DateInput } from "@mantine/dates";

export type PreliminaryFormData = {
  fullName: string;
  dateOfBirth: string;
  gender: string;
  contactNumber: string;
  address: string;
  region: string;
  preferredLanguage: string;
  ageEligible: string;
  weightEligible: string;
  healthToday: string;
  recentDonation: string;
  chronicIllness: string;
};

interface PreliminaryFormProps {
  onSubmit: (data: PreliminaryFormData) => void;
}

const PreliminaryForm = ({ onSubmit }: PreliminaryFormProps) => {
  const form = useForm<PreliminaryFormData>({
    initialValues: {
      fullName: "",
      dateOfBirth: "",
      gender: "",
      contactNumber: "",
      address: "",
      region: "",
      preferredLanguage: "",
      ageEligible: "",
      weightEligible: "",
      healthToday: "",
      recentDonation: "",
      chronicIllness: "",
    },
    validate: {
      fullName: (value) => (value.length > 0 ? null : "Full name is required"),
      dateOfBirth: (value) =>
        value.length > 0 ? null : "Date of birth is required",
      gender: (value) => (value.length > 0 ? null : "Gender is required"),
      contactNumber: (value) =>
        value.length > 0 ? null : "Contact number is required",
      address: (value) => (value.length > 0 ? null : "Address is required"),
      region: (value) => (value.length > 0 ? null : "Region is required"),
      preferredLanguage: (value) =>
        value.length > 0 ? null : "Preferred language is required",
      ageEligible: (value) =>
        value.length > 0 ? null : "This field is required",
      weightEligible: (value) =>
        value.length > 0 ? null : "This field is required",
      healthToday: (value) =>
        value.length > 0 ? null : "This field is required",
      recentDonation: (value) =>
        value.length > 0 ? null : "This field is required",
      chronicIllness: (value) =>
        value.length > 0 ? null : "This field is required",
    },
  });

  return (
    <form
      onSubmit={form.onSubmit((values) => onSubmit(values))}
      className="p-6 flex flex-col bg-white rounded-lg gap-2"
    >
      {/* Personal Information */}
      <TextInput label="Full Name" {...form.getInputProps("fullName")} />
      <DateInput
        label="Date of Birth"
        placeholder="DD/MM/YYYY"
        {...form.getInputProps("dateOfBirth")}
      />
      <Select
        label="Gender"
        data={["Male", "Female"]}
        {...form.getInputProps("gender")}
      />
      <TextInput
        label="Contact Number"
        {...form.getInputProps("contactNumber")}
      />
      <TextInput label="Address" {...form.getInputProps("address")} />
      <TextInput label="Region" {...form.getInputProps("region")} />
      <Select
        label="Preferred Language"
        data={["Amharic", "English"]}
        {...form.getInputProps("preferredLanguage")}
      />

      {/* Eligibility Questions */}
      <Radio.Group
        label="Are you between 17 and 65 years old? (*)"
        {...form.getInputProps("ageEligible")}
      >
        <span className="flex flex-col gap-2">
          <Radio value="Yes" label="Yes" />
          <Radio value="No" label="No" />
        </span>
      </Radio.Group>

      <Radio.Group
        label="Do you weigh at least 50 kg (110 lbs)? (*)"
        {...form.getInputProps("weightEligible")}
      >
        <span className="flex flex-col gap-2">
          <Radio value="Yes" label="Yes" />
          <Radio value="No" label="No" />
        </span>
      </Radio.Group>

      <Radio.Group
        label="Are you feeling healthy and well today? (*)"
        {...form.getInputProps("healthToday")}
      >
        <span className="flex flex-col gap-2">
          <Radio value="Yes" label="Yes" />
          <Radio value="No" label="No" />
        </span>
      </Radio.Group>
      <Radio.Group
        label="Have you donated blood in the last 3 months (for men) or 4 months (for women)?"
        {...form.getInputProps("recentDonation")}
      >
        <span className="flex flex-col gap-2">
          <Radio value="Yes" label="Yes" />
          <Radio value="No" label="No" />
        </span>
      </Radio.Group>
      <Radio.Group
        label="Do you have any chronic illnesses (e.g., diabetes, hypertension) that are not well-controlled?"
        {...form.getInputProps("chronicIllness")}
      >
        <span className="flex flex-col gap-2">
          <Radio value="Yes" label="Yes" />
          <Radio value="No" label="No" />
        </span>
      </Radio.Group>

      <Group position="center" mt="md">
        <Button type="submit">Check Eligibility</Button>
      </Group>
    </form>
  );
};

export default PreliminaryForm;
