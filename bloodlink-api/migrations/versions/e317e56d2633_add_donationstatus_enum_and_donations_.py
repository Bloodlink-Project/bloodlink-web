"""Add DonationStatus enum and donations table

Revision ID: e317e56d2633
Revises: fe304466dd47
Create Date: 2025-01-17 03:29:53.038227

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects.postgresql import ENUM


donation_status_enum = ENUM(
    'PENDING',
    'ACCEPTED',
    'REJECTED',
    'COMPLETED',
    'CANCELLED',
    'EXPIRED',
    'IN_TRANSIT',
    'DELIVERED',
    'DAMAGED',
    name='donation_status'
)


# revision identifiers, used by Alembic.
revision: str = 'e317e56d2633'
down_revision: Union[str, None] = 'fe304466dd47'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    # Create the enum type in the database
    donation_status_enum.create(op.get_bind(), checkfirst=True)

    # Alter the column to use the new enum type with a USING clause
    op.execute(
        """
        ALTER TABLE donations 
        ALTER COLUMN status TYPE donation_status 
        USING status::donation_status
        """
    )


def downgrade() -> None:
    # Revert the column to use VARCHAR
    op.alter_column(
        'donations',
        'status',
        existing_type=donation_status_enum,
        type_=sa.VARCHAR(),
        nullable=True
    )

    # Drop the enum type from the database
    donation_status_enum.drop(op.get_bind(), checkfirst=True)

