
from bloodlink_api.auth.jwt_bearer import JWTBearer
from bloodlink_api.persistance.database import get_db
from bloodlink_api.user.dtos.update_user_dto import UpdateUserDto
from bloodlink_api.user.services.user_service import UserService
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession


user_router = APIRouter(
    prefix="/users",
    tags=["Users"],
    dependencies=[Depends(JWTBearer())],
)

@user_router.get("/")
async def get_all_users(skip: int = 0, limit: int = 10, db: AsyncSession = Depends(get_db)):
    """
    Retrieve all users.
    """
    user_service = UserService(db)
    try:
        users = await user_service.get_all_users(skip, limit)
        return {
            "message": "Users retrieved successfully",
            "data": users,
        }
    except Exception as e:
        raise e


@user_router.get("/{user_id}")
async def get_user(user_id: str, db: AsyncSession = Depends(get_db)):
    """
    Retrieve a user by ID.
    """
    user_service = UserService(db)
    try:
        user = await user_service.get_user(user_id)
        return {
            "message": "User retrieved successfully",
            "data": user,
        }
    except Exception as e:
        raise e
    

@user_router.put("/{user_id}")
async def update_user(user_id: str, payload: UpdateUserDto, db: AsyncSession = Depends(get_db)):
    """
    Update a user by ID.
    """
    user_service = UserService(db)
    try:
        user = await user_service.update_user(user_id, payload)
        return {
            "message": "User updated successfully",
            "data": user,
        }
    except Exception as e:
        raise e
    
@user_router.delete("/{user_id}")
async def delete_user(user_id: str, db: AsyncSession = Depends(get_db)):
    """
    Delete a user by ID.
    """
    user_service = UserService(db)
    try:
        user = await user_service.delete_user(user_id)
        return {
            "message": "User deleted successfully",
            "data": user,
        }
    except Exception as e:
        raise e