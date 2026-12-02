"""Authentication APIs: member registration and login placeholder."""

from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.core.responses import success_response
from app.database import get_db
from app.schemas.user import UserLoginRequest, UserRegisterRequest, UserResponse
from app.services.auth_service import register_member

router = APIRouter(prefix="/api/v1/auth", tags=["Authentication"])


@router.post("/register", status_code=status.HTTP_201_CREATED)
def register(request: UserRegisterRequest, db: Session = Depends(get_db)):
    """Public member registration API. Creates an unassigned member."""

    user = register_member(db, request)

    return success_response(
        message="Member registered successfully",
        data=UserResponse.model_validate(user).model_dump(by_alias=True, mode="json"),
        status_code=status.HTTP_201_CREATED,
    )


@router.post("/login")
def login(request: UserLoginRequest, db: Session = Depends(get_db)):
    """Login placeholder. JWT authentication can be added later."""

    return success_response(
        message="Login endpoint is ready. Authentication will be implemented later.",
        data={"identifier": request.identifier, "accessToken": None, "refreshToken": None},
    )
