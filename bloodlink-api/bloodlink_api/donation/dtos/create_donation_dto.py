from pydantic import BaseModel, Field
from uuid import UUID

class CreateDonationDto(BaseModel):
    donor_id: UUID = Field(..., description="Unique identifier of the donor")
    donation_center_id: UUID = Field(..., description="Unique identifier of the donation center")
    quantity: float = Field(..., gt=0, description="Quantity of the donation in liters or units")