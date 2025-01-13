from sqlalchemy import Column, Float, String, ForeignKey
from sqlalchemy.orm import relationship
from ..database import Base, BaseModelMixin
from sqlalchemy.dialects.postgresql import UUID


class Donation(Base, BaseModelMixin):
    __tablename__ = "donations"

    quantity = Column(Float)
    donor_id = Column(UUID(as_uuid=True), ForeignKey("donors.id"))
    donation_center_id = Column(UUID(as_uuid=True), ForeignKey("donation_centers.id"))
    status = Column(String)
    donor = relationship("DonorUser", back_populates="donations")
    donation_center = relationship("DonationCenter", back_populates="donations")
