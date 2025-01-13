"""Donation entity module."""

from dataclasses import dataclass
from uuid import UUID
from .users import DonorUser
from .donation_center import DonationCenter
from ..enums import DonationStatus


@dataclass
class Donation:
    """Donation class."""

    id: UUID
    quantity: float
    donor: DonorUser
    donation_center: DonationCenter
    status: DonationStatus
    created_at: str
    updated_at: str
