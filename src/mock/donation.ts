import { Donation } from '@/lib/schemas/donation/donation.schema';
import { OwningEntityType } from '@/lib/schemas/common/types';

export const mockDonation: Donation = {
    id: 'donation-12345',
    blood_group: 'O+',
    quantity: 450,
    donor_id: 'donor-12345',
    collection_center_id: 'cc-12345',
    current_location_type: OwningEntityType.BLOODBANK,
    current_collection_center_id: 'cc-54321',
    created_at: '2025-05-15T08:00:00',
    collection_date: '2025-05-15T09:30:00',
    movements: [

    ],
};
