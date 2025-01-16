from pydantic import BaseModel, Field, EmailStr

class LoginUserDto(BaseModel):
    email: EmailStr = Field(..., description="User's email address")
    password: str = Field(..., description="User's password")

class RefreshAccessToken(BaseModel):
    refresh_token: str = Field(..., description="Refresh token")
