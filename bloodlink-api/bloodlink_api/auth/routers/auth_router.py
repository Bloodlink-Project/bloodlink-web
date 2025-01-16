#routers/auth.py or authentication.py
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from bloodlink_api.auth.dtos.email_registration_dto import EmailRegistrationDto
from bloodlink_api.auth.dtos.login_dto import LoginUserDto
from bloodlink_api.persistance.database import get_db
from datetime import timedelta
from fastapi.security import OAuth2PasswordBearer
from bloodlink_api.auth.services.auth_service import AuthService


auth_router = APIRouter(prefix="/auth", tags=["Authentication"])
oauth2bearer = OAuth2PasswordBearer(tokenUrl="auth/login")

@auth_router.post("/register")
async def register_user(payload: EmailRegistrationDto, db: AsyncSession = Depends(get_db)):
    """
    Register a new user with email and password.
    """
    auth_service = AuthService(db)
    try:
        user = await auth_service.register_via_email(payload)
        return user
    except HTTPException as e:
        raise e


@auth_router.post("/login")
async def login_user(payload: LoginUserDto, db: AsyncSession = Depends(get_db)):
    """
    Login user and return access and refresh tokens.
    """
    auth_service = AuthService(db)
    try:
        credentials = await auth_service.validate_credentials(payload.email, payload.password)
        access_token = auth_service.create_access_token(credentials["sub"], timedelta(minutes=30))
        refresh_token = auth_service.create_refresh_token(credentials["sub"], timedelta(minutes=1008))
        return {
            "access_token": access_token,
            "token_type": "bearer",
            "refresh_token": refresh_token,
            "user_id": credentials["sub"],
        }
    except HTTPException as e:
        raise e