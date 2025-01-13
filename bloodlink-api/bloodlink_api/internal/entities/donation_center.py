"""Donation center entity module."""

from dataclasses import dataclass
from uuid import UUID


@dataclass
class DonationCenter:
    """Donation center class."""

    id: UUID
    name: str
    longitude: str
    latitude: str
    is_active: bool
    active_hours: str
    created_at: str
    updated_at: str
