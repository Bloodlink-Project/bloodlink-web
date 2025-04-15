"use client";
import { useState } from "react";
import DonationCentersForm from "@/components/bloodbank/donation-centers/donation-centers-form";
import { Button, Alert } from "@mantine/core";
import { IconPlus } from "@tabler/icons-react";
import DonationCentersDetail from "@/components/bloodbank/donation-centers/donation-centers-detail";

const CollectionCenter = () => {
  const [newFormOpen, setNewFormOpen] = useState(false);
  const [success, setSuccess] = useState(false);

  return (
    <div>
      
      {!newFormOpen && (
        <div className="flex justify-end mb-8">
          <Button
            className="bg-red-500 hover:bg-red-600 flex items-center"
            onClick={() => {
              setNewFormOpen(true);
            }}
          >
            <span className="mr-2">
              <IconPlus size={16} />
            </span>
            <span>Create Donation Center</span>
          </Button>
        </div>
      )}

      {!newFormOpen && (
        <DonationCentersDetail />
      )}

      {newFormOpen && (
        <DonationCentersForm
          onClose={() => setNewFormOpen(false)}
          onSuccess={() => setSuccess(true)}
        />
      )}
      {success && (
        <Alert color="green">Donation center created successfully!</Alert>
      )}
    </div>
  );
};

export default CollectionCenter;
