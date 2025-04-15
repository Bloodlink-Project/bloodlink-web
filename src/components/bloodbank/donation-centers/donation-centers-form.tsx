"use client";

import { useState } from "react";
import { useForm } from "@mantine/form";
import {
  TextInput,
  Textarea,
  Button,
  Group,
  Grid,
  Title,
  Alert,
} from "@mantine/core";
import { DatePickerInput, TimeInput } from "@mantine/dates";
import { IconClock, IconCalendar } from "@tabler/icons-react";
import LocationPicker from "./location-picker";

export type DonationCenterData = {
  name: string;
  location: string;
  latitude: number | null;
  longitude: number | null;
  contactNumber: string;
  email: string;
  eventDate: [Date | null, Date | null];
  startEventTime: Date | null;
  endEventTime: Date | null;
};

export default function DonationCentersForm({ onClose, onSuccess }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<DonationCenterData>({
    initialValues: {
      name: "",
      location: "",
      latitude: null,
      longitude: null,
      contactNumber: "",
      email: "",
      eventDate: [null, null],
      startEventTime: null,
      endEventTime: null,
    },
    validate: {
      name: (value) => (value.length > 0 ? null : "Name is required"),
      contactNumber: (value) =>
        /^\d{10}$/.test(value)
          ? null
          : "Invalid phone number (10 digits required)",
      email: (value) => (/^\S+@\S+$/.test(value) ? null : "Invalid email"),
      eventDate: (value) => {
        if (!value || !Array.isArray(value) || value.length !== 2) {
          return "Please select both a start and end date";
        }
        const [startDate, endDate] = value;
        if (!startDate) {
          return "Please select a start date";
        }
        if (startDate < new Date()) {
          return "Start date must be in the future";
        }
        if (!endDate) {
          return "Please select an end date";
        }
        if (endDate < startDate) {
          return "End date must be after or the same as the start date";
        }
        return null;
      },
      startEventTime: (value, values) => {
        if (!value) return "Please select a start time";

        return null;
      },
      endEventTime: (value, values) => {
        if (!value) return "Please select an end time";

        return null;
      },
    },
  });

  const handleLocationSelect = (lat: number, lng: number) => {
    form.setFieldValue("latitude", lat);
    form.setFieldValue("longitude", lng);
  };

  const handleSubmit = async (values: DonationCenterData) => {
    setLoading(true);
    setError(null);

    const payload = {
      ...values,
    };

    form.reset();
    console.log("Form submitted successfully", payload);
    onClose(true);
    onSuccess(true);
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <Title order={3}>Create Donation Center</Title>
      {error && <Alert color="red">{error}</Alert>}

      <form onSubmit={form.onSubmit(handleSubmit)}>
        <Grid gutter="lg">
          <Grid.Col span={12}>
            <TextInput
              label="Name"
              placeholder="Enter the name of the donation center or event"
              {...form.getInputProps("name")}
            />
          </Grid.Col>
          <Grid.Col>
            <Textarea
              label="Location"
              placeholder="Enter the full address"
              {...form.getInputProps("location")}
            />
          </Grid.Col>

          <p className="ml-2.5 font-medium text-sm">Pick the location</p>
          <LocationPicker
            latitude={form.values.latitude}
            longitude={form.values.longitude}
            onLocationSelect={handleLocationSelect}
          />

          <Grid.Col span={12}>
            <TextInput
              label="Contact Number"
              placeholder="Enter phone number"
              {...form.getInputProps("contactNumber")}
            />
          </Grid.Col>
          <Grid.Col span={12}>
            <TextInput
              label="Email"
              placeholder="Enter email address"
              {...form.getInputProps("email")}
            />
          </Grid.Col>

          <Grid.Col span={6}>
            <TimeInput
              label="Event Start Time"
              placeholder="Select the start time"
              rightSection={<IconClock size={18} />}
              {...form.getInputProps("startEventTime")}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TimeInput
              label="Event End Time"
              placeholder="Select the end time"
              rightSection={<IconClock size={18} />}
              {...form.getInputProps("endEventTime")}
            />
          </Grid.Col>
          <Grid.Col span={12}>
            <Group mt="md">
              <Button color="#000" onClick={() => onClose(true)}>
                Close
              </Button>
              <Button type="submit" loading={loading}>
                Create Donation Center
              </Button>
            </Group>
          </Grid.Col>
        </Grid>
      </form>
    </div>
  );
}
