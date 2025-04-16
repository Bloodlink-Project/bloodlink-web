'use client';

import { useState } from 'react';
import PreliminaryForm, { PreliminaryFormData } from './preliminiaryForm';
import DetailedForm, { DetailedFormData } from './detailed-form';

// Define form stages
type FormStage = 'preliminary' | 'detailed' | 'ineligible' | 'submitted';

const BloodDonationForm = () => {
  const [stage, setStage] = useState<FormStage>('preliminary');
  const [preliminaryData, setPreliminaryData] = useState<PreliminaryFormData | null>(null);

  // Handle preliminary form submission
  const handlePreliminarySubmit = (data: PreliminaryFormData) => {
    setPreliminaryData(data);
    if (isEligible(data)) {
      setStage('detailed');
    } else {
      setStage('ineligible');
    }
  };

  // Eligibility check for preliminary form
  const isEligible = (data: PreliminaryFormData): boolean => {
    return (
      data.ageEligible === 'Yes' &&
      data.weightEligible === 'Yes' &&
      data.healthToday === 'Yes' &&
      data.chronicIllness === 'No'
    );
  };

  // Handle detailed form submission
  const handleDetailedSubmit = (data: DetailedFormData) => {
    console.log('Final Submission:', { preliminary: preliminaryData, detailed: data });
    setStage('submitted');
  };

  // Render based on current stage
  switch (stage) {
    case 'preliminary':
      return <PreliminaryForm onSubmit={handlePreliminarySubmit} />;
    case 'detailed':
      return <DetailedForm onSubmit={handleDetailedSubmit} />;
    case 'ineligible':
      return (
        <div>
          <h2>Eligibility Result</h2>
          <p>Thank you for your interest. At this time, you do not meet the eligibility criteria.</p>
        </div>
      );
    case 'submitted':
      return (
        <div>
          <h2>Submission Successful</h2>
          <p>Thank you! Your application has been submitted. We will contact you shortly.</p>
        </div>
      );
    default:
      return null;
  }
};

export default BloodDonationForm;