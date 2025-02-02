# routers/auth.py or authentication.py
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from bloodlink_api.auth.dtos.email_registration_dto import EmailRegistrationDto
from bloodlink_api.auth.dtos.login_dto import LoginUserDto

from bloodlink_api.persistance.database import get_db
from datetime import timedelta
from fastapi.security import OAuth2PasswordBearer
from bloodlink_api.auth.services.auth_service import AuthService
from bloodlink_api.auth.jwt_bearer import JWTBearer
from typing import Annotated

from bloodlink_api.persistance.models.user import DonorUser


auth_router = APIRouter(prefix="/auth", tags=["Authentication"])
oauth2bearer = OAuth2PasswordBearer(tokenUrl="auth/login")


async def get_current_user(
    token: str = Depends(JWTBearer()), db: AsyncSession = Depends(get_db)
) -> DonorUser:
    """
    Extracts the user from the JWT token.
    """
    auth_service = AuthService(db)
    payload = auth_service.decode_token(token)

    if not payload:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired token",
        )

    user = await auth_service.get_user_by_id(payload["sub"])
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found",
        )

    return user


@auth_router.post("/register")
async def register_user(
    payload: EmailRegistrationDto, db: AsyncSession = Depends(get_db)
):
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
        credentials = await auth_service.validate_credentials(
            payload.email, payload.password
        )
        access_token = auth_service.create_access_token(
            credentials["sub"], timedelta(minutes=30)
        )
        refresh_token = auth_service.create_refresh_token(
            credentials["sub"], timedelta(minutes=1008)
        )
        return {
            "access_token": access_token,
            "token_type": "bearer",
            "refresh_token": refresh_token,
            "user_id": credentials["sub"],
        }
    except HTTPException as e:
        raise e


@auth_router.get("/me")
async def get_me(current_user: Annotated[DonorUser, Depends(get_current_user)]):
    """
    Get the currently authenticated user.
    """
    return current_user
