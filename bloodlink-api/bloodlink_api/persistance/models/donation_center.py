from sqlalchemy import Column, String, Boolean
from sqlalchemy.orm import relationship
from ..database import Base, BaseModelMixin


class DonationCenter(Base, BaseModelMixin):
    """Donation center model."""

    __tablename__ = "donation_centers"

    name = Column(String)
    longitude = Column(String)
    latitude = Column(String)
    is_active = Column(Boolean)
    active_hours = Column(String)
    donations = relationship("Donation", back_populates="donation_center")
