import jwt
import os
from passlib.context import CryptContext
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from typing import Optional
from datetime import datetime, timedelta
from typing import Union, Any, Optional

from bloodlink_api.auth.dtos.email_registration_dto import EmailRegistrationDto
from bloodlink_api.persistance import models
from bloodlink_api.auth.exceptions.auth_exceptions import (
    InvalidCredentialsException,
    UserAlreadyExistsException,
)
from bloodlink_api.shared.security.security import pwd_context

from bloodlink_api.persistance import models
from bloodlink_api.auth.exceptions.auth_exceptions import (
    InvalidCredentialsException,
    UserAlreadyExistsException,
)
from bloodlink_api.persistance.models.user import DonorUser


class AuthService:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def get_user_by_id(self, user_id: int) -> Optional[DonorUser]:
        stmt = select(DonorUser).where(DonorUser.id == user_id)
        result = await self.db.execute(stmt)
        user = result.scalars().first()
        return user

    async def get_user(self, email: str) -> Optional[DonorUser]:
        stmt = select(DonorUser).where(DonorUser.email == email)
        result = await self.db.execute(stmt)
        user = result.scalars().first()
        return user

    def create_user(self, user: EmailRegistrationDto) -> DonorUser:
        hashed_password = pwd_context.hash(user.password)
        db_user = models.DonorUser(
            first_name=user.first_name,
            last_name=user.last_name,
            email=user.email,
            password=hashed_password,
        )

        self.db.add(db_user)
        self.db.commit()
        self.db.refresh(db_user)
        return db_user

    async def validate_credentials(self, email: str, password: str):
        user = await self.get_user(email)

        if not user:
            raise InvalidCredentialsException()

        if not pwd_context.verify(password, user.password):
            raise InvalidCredentialsException()

        return {
            "sub": user.id,
            "email": user.email,
        }

    async def register_via_email(
        self, email_registration_dto: EmailRegistrationDto, token: Optional[str] = None
    ):
        email = email_registration_dto.email
        password = email_registration_dto.password

        existing_user = await self.get_user(email)

        if existing_user:
            raise UserAlreadyExistsException()

        hashed_password = pwd_context.hash(password)
        new_user = DonorUser(
            password=hashed_password,
            **email_registration_dto.dict(exclude={"password"}),
        )

        self.db.add(new_user)
        await self.db.commit()
        await self.db.refresh(new_user)

        return new_user

    def create_access_token(
        self, subject: Union[str, Any], expires_delta: int = None
    ) -> str:
        if expires_delta is not None:
            expires_delta = datetime.utcnow() + expires_delta
        else:
            expires_delta = datetime.utcnow() + timedelta(
                minutes=os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES")
            )

        to_encode = {"exp": expires_delta, "sub": str(subject)}
        encoded_jwt = jwt.encode(
            to_encode, os.getenv("ACCESS_SECRET_KEY"), os.getenv("ALGORITHM")
        )
        return encoded_jwt

    def create_refresh_token(
        self, subject: Union[str, Any], expires_delta: int = None
    ) -> str:
        if expires_delta is not None:
            expires_delta = datetime.utcnow() + expires_delta
        else:
            expires_delta = datetime.utcnow() + timedelta(
                minutes=os.getenv("REFRESH_TOKEN_EXPIRE_MINUTES")
            )

        to_encode = {"exp": expires_delta, "sub": str(subject)}
        encoded_jwt = jwt.encode(
            to_encode, os.getenv("REFRESH_SECRET_KEY"), os.getenv("ALGORITHM")
        )
        return encoded_jwt

    def decode_token(self, token: str) -> Optional[dict]:
        try:
            payload = jwt.decode(
                token,
                os.getenv("ACCESS_SECRET_KEY"),
                algorithms=[os.getenv("ALGORITHM")],
            )
            return payload
        except jwt.ExpiredSignatureError:
            return None
        except jwt.InvalidTokenError:
            return None
