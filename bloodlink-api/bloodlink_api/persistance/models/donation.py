from sqlalchemy import Column, Enum, Float, String, ForeignKey
from sqlalchemy.orm import relationship

from bloodlink_api.internal.enums import DonationStatus
from ..database import Base, BaseModelMixin
from sqlalchemy.dialects.postgresql import UUID


class Donation(Base, BaseModelMixin):
    __tablename__ = "donations"

    quantity = Column(Float)
    donor_id = Column(UUID(as_uuid=True), ForeignKey("donors.id"))
    donation_center_id = Column(UUID(as_uuid=True), ForeignKey("donation_centers.id"))
    status = Column(Enum(DonationStatus, name="donation_status"), nullable=False)
    donor = relationship("DonorUser", back_populates="donations")
    donation_center = relationship("DonationCenter", back_populates="donations")
