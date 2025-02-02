from datetime import datetime
from multiprocessing import get_context
import uuid
from bloodlink_api.persistance.models.user import DonorUser
from bloodlink_api.shared.exceptions.exceptions import InvalidUUIDException
from bloodlink_api.user.dtos.update_user_dto import UpdateUserDto
from bloodlink_api.user.exceptions.user_exceptions import UserNotFoundException
from bloodlink_api.shared.security.security import pwd_context
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession


class UserService:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def get_user(self, user_id: str):
        try:
            uuid.UUID(user_id)
        except ValueError:
            raise InvalidUUIDException(user_id)

        stmt = select(DonorUser).where(DonorUser.id == user_id)
        result = await self.db.execute(stmt)
        user = result.scalars().first()
        
        if not user:
            raise UserNotFoundException(user_id=user_id)
        
        return user

    async def update_user(self, user_id: str, payload: UpdateUserDto):
        user = await self.get_user(user_id)
        if not user:
            raise UserNotFoundException(user_id=user_id)

        for key, value in payload.dict(exclude_unset=True).items():
            if key == "password":
                value = pwd_context.hash(value)
            setattr(user, key, value)


        user.updated_at = datetime.utcnow()
        
        self.db.add(user)
        await self.db.commit()
        await self.db.refresh(user)
        return user
    

    async def delete_user(self, user_id: str):
        user = await self.get_user(user_id)
        if not user:
            raise UserNotFoundException(user_id=user_id)
        
        await self.db.delete(user)
        await self.db.commit()
        return user
    

    async def get_all_users(self, skip: int = 0, limit: int = 10):
        stmt = select(DonorUser).offset(skip).limit(limit)
        result = await self.db.execute(stmt)
        users = result.scalars().all()
        return users

