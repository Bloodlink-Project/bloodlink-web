from uuid import uuid4
import uuid
from datetime import datetime
from bloodlink_api.shared.exceptions.exceptions import InvalidUUIDException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from typing import List, Optional
from sqlalchemy.future import select
from sqlalchemy.sql import func
from sqlalchemy.orm import joinedload
from typing import Dict


from bloodlink_api.donation.dtos.create_donation_dto import CreateDonationDto
from bloodlink_api.donation.dtos.update_donation_dto import UpdateDonationDto
from bloodlink_api.persistance.models.donation import Donation
from bloodlink_api.persistance.models.user import DonorUser
from bloodlink_api.persistance.models.donation_center import DonationCenter
from bloodlink_api.internal.enums import DonationStatus
from bloodlink_api.donation.exceptions.donation_exceptions import (
    DonationNotFoundException,
    DonorNotFoundException,
    DonationCenterNotFoundException,
    InvalidStatusTransitionException,
)

class DonationService:
    def __init__(self, db: AsyncSession):
        self.db = db
        self.ALLOWED_STATUS_TRANSITIONS = {
        DonationStatus.PENDING: {DonationStatus.ACCEPTED, DonationStatus.REJECTED, DonationStatus.CANCELLED},
        DonationStatus.ACCEPTED: {DonationStatus.IN_TRANSIT, DonationStatus.CANCELLED},
        DonationStatus.REJECTED: {},
        DonationStatus.COMPLETED: {},
        DonationStatus.CANCELLED: {},
        DonationStatus.EXPIRED: {},
        DonationStatus.IN_TRANSIT: {DonationStatus.DELIVERED, DonationStatus.DAMAGED},
        DonationStatus.DELIVERED: {DonationStatus.COMPLETED},
        DonationStatus.DAMAGED: {},
    }

    async def get_donation(self, donation_id: str) -> Donation:
        try:
            uuid.UUID(donation_id)
        except ValueError:
            raise InvalidUUIDException(donation_id)

        stmt = select(Donation).where(Donation.id == donation_id)
        result = await self.db.execute(stmt)
        donation = result.scalars().first()
        
        if not donation:
            raise DonationNotFoundException()
        
        return donation
    
    # update donation
    async def update_donation(self, donation_id: str, payload: UpdateDonationDto) -> Donation:
        donation = await self.get_donation(donation_id)
        if not donation:
            raise DonationNotFoundException()

        if (payload.donor_id):
            donor = await self.db.get(DonorUser, payload.donor_id)
            if not donor:
                raise DonorNotFoundException(payload.donor_id)
            donation.donor = donor

        if (payload.donation_center_id):
            donation_center = await self.db.get(DonationCenter, payload.donation_center_id)
            if not donation_center:
                raise DonationCenterNotFoundException(payload.donation_center_id)
            donation.donation_center = donation_center

        if (payload.quantity):
            donation.quantity = payload.quantity

        
        donation.updated_at = datetime.utcnow()

        await self.db.commit()
        await self.db.refresh(donation)

        return donation
        
    async def get_donations_by_user(self, user_id: str) -> List[Donation]:
        stmt = select(Donation).where(Donation.donor_id == user_id)
        result = await self.db.execute(stmt)
        donations = result.scalars().all()

        if not donations:
            raise DonationNotFoundException()
        return donations
    

    async def get_all_donations(self, skip: int = 0, limit: int = 10) -> Dict:
        """
        Retrieve all donations with optional filters and pagination.

        :param skip: Number of records to skip for pagination.
        :param limit: Number of records to fetch for pagination.
        :return: A dictionary containing donations and pagination metadata.
        """
        # Query to count the total number of donations
        count_stmt = select(func.count(Donation.id))
        total_count_result = await self.db.execute(count_stmt)
        total_count = total_count_result.scalar()

        # Query to retrieve donations with offset and limit
        stmt = select(Donation).offset(skip).limit(limit)
        result = await self.db.execute(stmt)
        donations = result.scalars().all()

        # Pagination metadata
        pagination = {
            "total": total_count,
            "skip": skip,
            "limit": limit,
            "has_more": skip + limit < total_count,
        }

        return {
            "donations": donations,
            "pagination": pagination
            }
    

    async def get_donations_by_status(self, status: DonationStatus, skip: int = 0, limit: int = 10) -> List[Donation]:
        """
        Retrieve donations filtered by status with pagination.

        :param status: The status to filter donations by.
        :param skip: Number of records to skip for pagination.
        :param limit: Number of records to fetch for pagination.
        :return: List of donations with the specified status.
        """
        stmt = (
            select(Donation)
            .where(Donation.status == status)
            .options(joinedload(Donation.donor), joinedload(Donation.donation_center))
            .offset(skip)
            .limit(limit)
        )
        result = await self.db.execute(stmt)
        donations = result.scalars().all()

        if not donations:
            raise DonationNotFoundException()
        return donations
            

        
    async def create_donation(self, donor_id: str, donation_center_id: str, quantity: float) -> Donation:
        donor = await self.db.get(DonorUser, donor_id)
        if not donor:
            raise DonorNotFoundException(donor_id)

        donation_center = await self.db.get(DonationCenter, donation_center_id)
        if not donation_center:
            raise DonationCenterNotFoundException(donation_center_id)

        new_donation = Donation(
            id=uuid4(),
            quantity=quantity,
            donor=donor,
            donation_center=donation_center,
            status=DonationStatus.PENDING,
            created_at=datetime.utcnow(),
            updated_at=datetime.utcnow(),
        )

        self.db.add(new_donation)
        await self.db.commit()
        await self.db.refresh(new_donation)

        return new_donation


    async def update_donation_status(self, donation_id: str, status: DonationStatus) -> Donation:
        donation = await self.get_donation(donation_id)
        if not donation:
            raise DonationNotFoundException()

        current_status = donation.status
        status = DonationStatus(value=status)

        if status not in self.ALLOWED_STATUS_TRANSITIONS.get(current_status, {}):
            raise InvalidStatusTransitionException(current_status, status)
        
        donation.status = status
        donation.updated_at = datetime.utcnow()

        await self.db.commit()
        await self.db.refresh(donation)

        return donation
       

    async def delete_donation(self, donation_id: str):
        donation = await self.get_donation(donation_id)
        if not donation:
            raise DonationNotFoundException()

        await self.db.delete(donation)
        await self.db.commit()

        return True
        