"""User entities module."""

from uuid import UUID
from datetime import datetime
from dataclasses import dataclass


@dataclass
class DonorUser:
    """Donor user class."""

    id: UUID
    first_name: str
    last_name: str
    email: str
    password: str
    blood_type: str
    phone_number: str
    address: str
    date_of_birth: datetime
    is_verified: bool
    created_at: datetime
    updated_at: datetime


@dataclass
class HospitalUser:
    """Hospital user class."""

    id: UUID
    name: str
    email: str
    password: str
    phone_number: str
    address: str
    is_verified: bool
    license_number: str
    created_at: datetime
    updated_at: datetime


@dataclass
class BloodBankUser:
    """Blood bank user class."""

    id: UUID
    name: str
    email: str
    password: str
    phone_number: str
    address: str
    is_verified: bool
    license_number: str
    created_at: datetime
    updated_at: datetime
