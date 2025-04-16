"use client";

import { useForm } from "@mantine/form";
import { Select, Radio, Checkbox, Button, Group } from "@mantine/core";

// Define the type for detailed form data
export type DetailedFormData = {
  hivHepatitisSyphilis: string; // "Yes" or "No"
  malariaLast6Months: string;
  recentIllness: string;
  pregnancyStatus: string; // "Yes", "No", "Not Applicable"
  recentSurgeryTattoo: string;
  alcoholLast24Hours: string;
  drugUse: string;
  travelMalariaArea: string;
  consent: boolean;
};

interface DetailedFormProps {
  onSubmit: (data: DetailedFormData) => void;
}

const DetailedForm = ({ onSubmit }: DetailedFormProps) => {
  const form = useForm<DetailedFormData>({
    initialValues: {
      hivHepatitisSyphilis: "",
      malariaLast6Months: "",
      recentIllness: "",
      pregnancyStatus: "",
      recentSurgeryTattoo: "",
      alcoholLast24Hours: "",
      drugUse: "",
      travelMalariaArea: "",
      consent: false,
    },
    validate: {
      hivHepatitisSyphilis: (value) =>
        value.length > 0 ? null : "This field is required",
      malariaLast6Months: (value) =>
        value.length > 0 ? null : "This field is required",
      recentIllness: (value) =>
        value.length > 0 ? null : "This field is required",
      pregnancyStatus: (value) =>
        value.length > 0 ? null : "This field is required",
      recentSurgeryTattoo: (value) =>
        value.length > 0 ? null : "This field is required",
      alcoholLast24Hours: (value) =>
        value.length > 0 ? null : "This field is required",
      drugUse: (value) => (value.length > 0 ? null : "This field is required"),
      travelMalariaArea: (value) =>
        value.length > 0 ? null : "This field is required",
      consent: (value) =>
        value ? null : "You must confirm the information is accurate",
    },
  });

  return (
    <form
      onSubmit={form.onSubmit((values) => onSubmit(values))}
      className="p-6 flex flex-col bg-white rounded-lg gap-2"
    >
      {/* Health History */}
      <Radio.Group
        label="Have you ever tested positive for HIV, hepatitis B, hepatitis C, or syphilis?"
        {...form.getInputProps("hivHepatitisSyphilis")}
      >
        <span className="flex flex-col gap-2">
          <Radio value="Yes" label="Yes" />
          <Radio value="No" label="No" />
        </span>
      </Radio.Group>
      <Radio.Group
        label="Have you had malaria in the last 6 months?"
        {...form.getInputProps("malariaLast6Months")}
      >
        <span className="flex flex-col gap-2">
          <Radio value="Yes" label="Yes" />
          <Radio value="No" label="No" />
        </span>
      </Radio.Group>
      <Radio.Group
        label="Have you had a fever, cold, or flu in the last 2 weeks?"
        {...form.getInputProps("recentIllness")}
      >
        <span className="flex flex-col gap-2">
          <Radio value="Yes" label="Yes" />
          <Radio value="No" label="No" />
        </span>
      </Radio.Group>
      <Select
        label="Are you pregnant, breastfeeding, or have you given birth in the last 6 months? (For females)"
        data={["Yes", "No", "Not Applicable"]}
        {...form.getInputProps("pregnancyStatus")}
      />
      <Radio.Group
        label="Have you had surgery, a tattoo, or piercing in the last 6 months?"
        {...form.getInputProps("recentSurgeryTattoo")}
      >
        <span className="flex flex-col gap-2">
          <Radio value="Yes" label="Yes" />
          <Radio value="No" label="No" />
        </span>
      </Radio.Group>

      {/* Lifestyle and Risk Factors */}
      <Radio.Group
        label="Have you consumed alcohol in the last 24 hours?"
        {...form.getInputProps("alcoholLast24Hours")}
      >
        <span className="flex flex-col gap-2">
          <Radio value="Yes" label="Yes" />
          <Radio value="No" label="No" />
        </span>
      </Radio.Group>
      <Radio.Group
        label="Have you used recreational drugs or shared needles?"
        {...form.getInputProps("drugUse")}
      >
        <span className="flex flex-col gap-2">
          <Radio value="Yes" label="Yes" />
          <Radio value="No" label="No" />
        </span>
      </Radio.Group>
      <Radio.Group
        label="Have you traveled to a malaria-endemic area outside Ethiopia in the last year?"
        {...form.getInputProps("travelMalariaArea")}
      >
        <span className="flex flex-col gap-2">
          <Radio value="Yes" label="Yes" />
          <Radio value="No" label="No" />
        </span>
      </Radio.Group>

      {/* Consent */}
      <Checkbox
        label="I confirm that all information provided is accurate to the best of my knowledge."
        {...form.getInputProps("consent", { type: "checkbox" })}
      />

      <Group position="center" mt="md">
        <Button type="submit">Finalize Application</Button>
      </Group>
    </form>
  );
};

export default DetailedForm;
