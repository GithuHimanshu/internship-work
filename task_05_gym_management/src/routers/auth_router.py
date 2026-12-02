import uuid
from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy import select
from sqlalchemy.orm import Session
from core.dependencies import get_current_user
from core.security import (
    CREDENTIALS_ERROR,
    create_access_token,
    create_refresh_token,
    decode_token,
    hash_password,
    verify_password,
)
from database.database import get_db
from models.user_model import User
from schemas.auth_schema import (
    RefreshRequest,
    RegisterRequest,
    TokenResponse,
    UserResponse,
    LoginRequest
)
from core.config import settings

REFRESH_TOKEN_SECRET = settings.REFRESH_TOKEN_SECRET
router = APIRouter(prefix="/api/v1/auth", tags=["Auth"])


def _issue_tokens(user: User) -> TokenResponse:
    user_id = str(user.id)
    return TokenResponse(
        access_token=create_access_token(user_id),
        refresh_token=create_refresh_token(user_id),
    )


@router.post("/register", response_model=UserResponse, status_code=status.HTTP_201_CREATED)
def register(data: RegisterRequest, db: Annotated[Session, Depends(get_db)]):
    existing = db.scalar(select(User).where(User.email == data.email))
    if existing:
        raise HTTPException(status.HTTP_409_CONFLICT,
                            "Email already registered.")

    user = User(
        email=data.email,
        hashed_password=hash_password(data.password),
        role="member",  # always member; admins are created manually
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return user


@router.post("/login", response_model=TokenResponse)
def login(
    data: LoginRequest,
    db: Annotated[Session, Depends(get_db)],
):
    user = db.scalar(select(User).where(User.email == data.email))

    if not user or not verify_password(data.password, user.hashed_password):
        raise HTTPException(
            status.HTTP_401_UNAUTHORIZED,
            "Incorrect email or password.",
            headers={"WWW-Authenticate": "Bearer"},
        )
    if not user.is_active:
        raise HTTPException(status.HTTP_403_FORBIDDEN, "Account is disabled.")

    return _issue_tokens(user)

# @router.post("/login", response_model=TokenResponse)
# def login(
#     form: Annotated[OAuth2PasswordRequestForm, Depends()],
#     db: Annotated[Session, Depends(get_db)],
# ):
#     # OAuth2 form calls the field "username"; we use it for email
#     user = db.scalar(select(User).where(User.email == form.username))

#     if not user or not verify_password(form.password, user.hashed_password):
#         raise HTTPException(
#             status.HTTP_401_UNAUTHORIZED,
#             "Incorrect email or password.",
#             headers={"WWW-Authenticate": "Bearer"},
#         )
#     if not user.is_active:
#         raise HTTPException(status.HTTP_403_FORBIDDEN, "Account is disabled.")

#     return _issue_tokens(user)


@router.post("/refresh", response_model=TokenResponse)
def refresh(data: RefreshRequest, db: Annotated[Session, Depends(get_db)]):
    user_id = decode_token(
        data.refresh_token, REFRESH_TOKEN_SECRET, "refresh")

    try:
        user = db.get(User, uuid.UUID(user_id))
    except ValueError:
        raise CREDENTIALS_ERROR

    if not user or not user.is_active:
        raise CREDENTIALS_ERROR

    return _issue_tokens(user)


@router.get("/me", response_model=UserResponse)
def me(current_user: Annotated[User, Depends(get_current_user)]):
    return current_user
