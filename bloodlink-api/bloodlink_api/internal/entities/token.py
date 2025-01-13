"""Token entity module."""

from dataclasses import dataclass
from uuid import UUID

@dataclass
class Token:
    """Token class."""

    id: UUID
    token: str
    user_id: UUID