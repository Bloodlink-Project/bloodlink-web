from fastapi import HTTPException, status


class InvalidUUIDException(HTTPException):
    def __init__(self, donation_id: str):
        super().__init__(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"The provided donation ID '{donation_id}' is not a valid UUID"
        )