from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession
from bloodlink_api.auth.jwt_bearer import JWTBearer
from bloodlink_api.donation.dtos.update_donation_dto import UpdateDonationDto
from bloodlink_api.persistance.database import get_db
from bloodlink_api.donation.services.donation_service import DonationService
from bloodlink_api.donation.dtos.create_donation_dto import CreateDonationDto
from bloodlink_api.internal.enums import DonationStatus

donation_router = APIRouter(
    prefix="/donations",
    tags=["Donations"],
    dependencies=[Depends(JWTBearer())],
)


@donation_router.post("/create")
async def create_donation(payload: CreateDonationDto, db: AsyncSession = Depends(get_db)):
    """
    Create a new donation.
    """
    donation_service = DonationService(db)
    try:
        donation = await donation_service.create_donation(
            donor_id=payload.donor_id,
            donation_center_id=payload.donation_center_id,
            quantity=payload.quantity,
        )
        return {
            "message": "Donation created successfully",
            "data": donation,
        }
    except Exception as e:
        raise e


@donation_router.get("/")
async def get_all_donations(
    skip: int = 0, 
    limit: int = 10, 
    db: AsyncSession = Depends(get_db)
):
    """
    Retrieve all donations with optional filters and pagination.
    """
    donation_service = DonationService(db)
    try:
        donations = await donation_service.get_all_donations(skip=skip, limit=limit)
        return {"message": "Donations retrieved successfully", "data": donations}
    except Exception as e:
        raise e
    

@donation_router.get("/status/{status}")
async def get_donations_by_status(
    status: DonationStatus, 
    skip: int = 0, 
    limit: int = 10, 
    db: AsyncSession = Depends(get_db)
):
    """
    Retrieve donations filtered by status.
    """
    donation_service = DonationService(db)
    try:
        donations = await donation_service.get_donations_by_status(status, skip=skip, limit=limit)
        return {"message": f"Donations with status {status.name} retrieved successfully", "data": donations}
    except Exception as e:
        raise e

    

@donation_router.get("/{donation_id}")
async def get_donation(donation_id: str, db: AsyncSession = Depends(get_db)):
    """
    Retrieve a donation by its ID.
    """
    donation_service = DonationService(db)
    try:
        donation = await donation_service.get_donation(donation_id)
        return {
            "message": "Donation retrieved successfully",
            "data": donation,
        }
    except Exception as e:
        raise e


@donation_router.get("/user/{user_id}")
async def get_donations_by_user(user_id: str, db: AsyncSession = Depends(get_db)):
    """
    Retrieve all donations made by a specific user.
    """
    donation_service = DonationService(db)
    try:
        donations = await donation_service.get_donations_by_user(user_id)
        return {
            "message": "Donations retrieved successfully",
            "data": donations,
        }
    except Exception as e:
        raise e


@donation_router.put("/{donation_id}/status")
async def update_donation_status(
        donation_id: str, 
        status: int = Query(...),
        db: AsyncSession = Depends(get_db)
    ):
    """
    Update the status of a donation.
    """
    donation_service = DonationService(db)
    try:
        updated_donation = await donation_service.update_donation_status(donation_id, status)
        return {
            "message": "Donation status updated successfully",
            "data": updated_donation,
        }
    except Exception as e:

        raise e

@donation_router.put("/{donation_id}")
async def update_donation(
    donation_id: str, 
    payload: UpdateDonationDto, 
    db: AsyncSession = Depends(get_db)
):
    """
    Update donation details.
    """
    donation_service = DonationService(db)
    try:
        updated_donation = await donation_service.update_donation(donation_id, payload)
        return {"message": "Donation updated successfully", "data": updated_donation}
    except Exception as e:
        raise e

@donation_router.delete("/{donation_id}")
async def delete_donation(donation_id: str, db: AsyncSession = Depends(get_db)):
    """
    Delete a donation by its ID.
    """
    donation_service = DonationService(db)
    try:
        success = await donation_service.delete_donation(donation_id)
        if success:
            return {"detail": "Donation deleted successfully"}
    except Exception as e:
        raise e
