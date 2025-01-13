from pydantic import BaseModel, EmailStr, Field

class EmailRegistrationDto(BaseModel):
    first_name: str = Field(..., description="User's first name")
    last_name: str = Field(..., description="User's last name")
    email: EmailStr = Field(..., description="User's email address")
    password: str = Field(
        ..., 
        min_length=6, 
        description="User's password (minimum length: 6 characters)"
    )
