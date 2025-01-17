"""Enums for the domain layer."""

from enum import Enum, IntEnum


class BloodType(Enum):
    """Enum for blood types."""

    A_POSITIVE = "A+"
    A_NEGATIVE = "A-"
    B_POSITIVE = "B+"
    B_NEGATIVE = "B-"
    AB_POSITIVE = "AB+"
    AB_NEGATIVE = "AB-"
    O_POSITIVE = "O+"
    O_NEGATIVE = "O-"


class DonationStatus(IntEnum):
    """Enum for donation process status."""

    PENDING = 1
    ACCEPTED = 2
    REJECTED = 3
    COMPLETED = 4
    CANCELLED = 5
    EXPIRED = 6
    IN_TRANSIT = 7
    DELIVERED = 8
    DAMAGED = 9
