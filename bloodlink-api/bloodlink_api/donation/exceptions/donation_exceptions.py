from fastapi import HTTPException, status

class DonationNotFoundException(HTTPException):
    def __init__(self, ):
        super().__init__(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Donation not found"
        )

class DonorNotFoundException(HTTPException):
    def __init__(self, donor_id: str):
        super().__init__(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Donor with ID '{donor_id}' not found"
        )

class DonationCenterNotFoundException(HTTPException):
    def __init__(self, donation_center_id: str):
        super().__init__(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Donation center with ID '{donation_center_id}' not found"
        )

class InvalidDonationStatusException(HTTPException):
    def __init__(self, status: str):
        super().__init__(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Invalid donation status '{status}'"
        )

class DuplicateDonationException(HTTPException):
    def __init__(self, donor_id: str, donation_center_id: str):
        super().__init__(
            status_code=status.HTTP_409_CONFLICT,
            detail=f"Duplicate donation attempt detected for donor '{donor_id}' at donation center '{donation_center_id}'"
        )

class InvalidUUIDException(HTTPException):
    def __init__(self, donation_id: str):
        super().__init__(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"The provided donation ID '{donation_id}' is not a valid UUID"
        )

class InvalidStatusTransitionException(HTTPException):
    def __init__(self, current_status, new_status):
        self.current_status = current_status
        self.new_status = new_status
        super().__init__(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Cannot transition from {current_status.name} to {new_status.name}"
        )