"""Authenticated user profile APIs."""

from fastapi import APIRouter, Depends

from app.api.deps import get_current_user_placeholder
from app.core.responses import success_response
from app.models import User
from app.schemas.user import UserResponse

router = APIRouter(prefix="/api/v1/users", tags=["Users"])


@router.get("/me")
def get_current_profile(current_user: User = Depends(get_current_user_placeholder)):
    """Returns the authenticated user's profile. Requires JWT after implementation."""

    return success_response(
        message="Current user profile retrieved successfully",
        data=UserResponse.model_validate(current_user).model_dump(by_alias=True, mode="json"),
    )
