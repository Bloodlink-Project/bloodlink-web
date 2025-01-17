from pydantic import BaseModel, Field
from typing import Optional
from uuid import UUID

class UpdateDonationDto(BaseModel):
    donor_id: Optional[UUID] = Field(None, description="Unique identifier of the donor")
    donation_center_id: Optional[UUID] = Field(None, description="Unique identifier of the donation center")
    quantity: Optional[float] = Field(None, gt=0, description="Quantity of the donation in liters or units")
