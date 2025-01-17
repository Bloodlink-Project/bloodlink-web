from uuid import uuid4
import uuid
from datetime import datetime
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from typing import List

from bloodlink_api.persistance.models.donation import Donation
from bloodlink_api.persistance.models.user import DonorUser
from bloodlink_api.persistance.models.donation_center import DonationCenter
from bloodlink_api.internal.enums import DonationStatus
from bloodlink_api.donation.exceptions.donation_exceptions import (
    DonationNotFoundException,
    DonorNotFoundException,
    DonationCenterNotFoundException,
    InvalidUUIDException,
)

class DonationService:
    def __init__(self, db: AsyncSession):
        self.db = db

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
        
    async def get_donations_by_user(self, user_id: str) -> List[Donation]:
        stmt = select(Donation).where(Donation.donor_id == user_id)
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

        donation.status = status
        donation.updated_at = datetime.utcnow().isoformat()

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
        