from bloodlink_api.internal.enums import BloodType
from pydantic import BaseModel, EmailStr, Field

class UpdateUserDto(BaseModel):
    first_name: str = Field(..., description="User's first name")
    last_name: str = Field(..., description="User's last name")
    email: EmailStr = Field(..., description="User's email address")
    password: str = Field(
        ..., 
        min_length=6, 
        description="User's password (minimum length: 6 characters)"
    )
    blood_type: BloodType | None = Field(None, description="User's blood type")
    phone_number: str | None = Field(None, description="User's phone number")
    address: str | None = Field(None, description="User's address")
    is_verified: bool | None = Field(None, description="Whether the user is verified")