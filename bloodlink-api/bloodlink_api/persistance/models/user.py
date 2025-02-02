from sqlalchemy import Column, String, Boolean, Enum
from sqlalchemy.orm import relationship
from ..database import Base, BaseModelMixin
from ...internal.enums import BloodType


class DonorUser(Base, BaseModelMixin):
    """Donor table."""

    __tablename__ = "donors"

    first_name = Column(String, index=True)
    last_name = Column(String)
    email = Column(String)
    password = Column(String)
    blood_type = Column(Enum(BloodType))
    phone_number = Column(String)
    address = Column(String)
    date_of_birth = Column(String)
    is_verified = Column(Boolean)

    donations = relationship("Donation", back_populates="donor")

class HospitalUser(Base, BaseModelMixin):
    """Hospital table."""

    __tablename__ = "hospitals"

    name = Column(String)
    email = Column(String)
    password = Column(String)
    phone_number = Column(String)
    address = Column(String)
    is_verified = Column(Boolean)
    license_number = Column(String)
    created_at = Column(String)
    updated_at = Column(String)


class BloodBankUser(Base, BaseModelMixin):
    """Blood bank table."""

    __tablename__ = "blood_banks"

    name = Column(String)
    email = Column(String)
    password = Column(String)
    phone_number = Column(String)
    address = Column(String)
    is_verified = Column(Boolean)
    license_number = Column(String)
