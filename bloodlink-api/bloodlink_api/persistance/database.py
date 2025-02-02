import os
import uuid
from sqlalchemy import DateTime, Column
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
import sqlalchemy.sql.functions as func
from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession
from sqlalchemy.dialects.postgresql import UUID


# Ensure your database URL uses asyncpg
print("DATABASE_URL", os.getenv("DATABASE_URL"))
SQLALCHEMY_DATABASE_URL = os.getenv("DATABASE_URL").replace("postgresql://", "postgresql+asyncpg://")

engine = create_async_engine(SQLALCHEMY_DATABASE_URL, future=True, echo=True) 
AsyncSessionLocal = sessionmaker(engine, class_=AsyncSession, expire_on_commit=False)


Base = declarative_base()


class BaseModelMixin:
    """Mixin for timestamp columns."""

    id = Column(UUID(as_uuid=True), primary_key=True, index=True, default=uuid.uuid4)
    created_at = Column(DateTime, default=func.now(), nullable=False)
    updated_at = Column(
        DateTime, default=func.now(), onupdate=func.now(), nullable=False
    )


async def get_db(): 
    async with AsyncSessionLocal() as session: 
        try: 
            yield session 
        finally: 
            await session.close()
